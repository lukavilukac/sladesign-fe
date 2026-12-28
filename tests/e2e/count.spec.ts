import type { Page } from '@playwright/test';
import { addButton, chooseDelivery, expect, submitForm, test, texts } from './shop';

const t = texts.sr;

// Collects what the shop sends to the counter. Automated browsers are not counted, so the page must not see that it is one.
const watch = async (page: Page, visible = true) => {
    const sent: Record<string, unknown>[] = [];
    if (visible) await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
    await page.route('**/api/stats', route => {
        sent.push(JSON.parse(route.request().postData() ?? ''));
        return route.fulfill({ status: 204 });
    });
    return sent;
};
const events = (sent: Record<string, unknown>[]) => sent.map(({ event, detail }) => detail ? `${event}:${detail}` : event);

test('a visit is counted once, with its source', async ({ page, context }) => {
    const sent = await watch(page);
    await page.goto('/?utm_source=ig&utm_medium=paid&utm_campaign=120&utm_content=340&email=ana@example.invalid');
    await expect.poll(() => sent).toEqual([{ event: 'visit', utm_source: 'ig', utm_medium: 'paid', utm_campaign: '120', utm_content: '340', referrer: '' }]);
    // Not page.reload(): in Firefox it is reported as a new navigation, unlike a real reload.
    const reloaded = page.waitForEvent('load');
    await page.evaluate(() => { window.location.reload(); });
    await reloaded;
    await page.getByRole('contentinfo').getByRole('link', { name: 'Uslovi korišćenja' }).click(); // Inside the shop
    await expect(page).toHaveURL(/uslovi-koriscenja$/);
    await page.goBack();
    await page.waitForTimeout(500);
    expect(sent).toHaveLength(1);
    expect(await context.cookies()).toEqual([]);
    expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['cart']);
});

test('the steps of an order and its error are counted', async ({ page }) => {
    const sent = await watch(page);
    let status = 500;
    await page.route('**/orders/create', route => route.fulfill({ status, json: { order_number: 'K7M4X' } }));
    await page.goto(t.checkout); // With an empty cart it is only a visit
    await expect.poll(() => events(sent)).toEqual(['visit']);
    sent.length = 0;

    await page.goto(t.product, { referer: 'http://127.0.0.1:3100/' });
    await addButton(page, 'sr').click();
    await page.getByRole('button', { name: t.cart }).click();
    await page.getByRole('dialog').getByRole('link', { name: t.toCheckout }).click();
    await expect.poll(() => events(sent)).toEqual(['view_product', 'add_to_cart:product', 'view_cart:header', 'begin_checkout']);
    expect(sent[1]).toEqual({ event: 'add_to_cart', product_id: 9001, detail: 'product' });
    sent.length = 0;

    await page.locator('#email_address').fill('test@example.invalid');
    await submitForm(page);
    await chooseDelivery(page);
    for (const [name, value] of Object.entries({ phone_number: '691112222', first_name: 'Test', last_name: 'Kupac', address: 'Ulica 1', city: 'Beograd', postal_code: '11000' })) await page.locator(`#${name}`).fill(value);
    await submitForm(page);
    await expect(page.getByRole('dialog').getByRole('button')).toBeVisible();
    status = 201;
    await page.getByRole('dialog').getByRole('button').click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await submitForm(page);
    await expect(page.getByRole('heading', { name: 'Uspešna porudžbina!' })).toBeVisible();
    expect(sent).toEqual([{ event: 'checkout_error', detail: 'server' }]);
});

test('the owner can turn counting off and on in a browser', async ({ page }) => {
    const sent = await watch(page);
    const messages: string[] = [];
    page.on('dialog', dialog => { messages.push(dialog.message()); return dialog.accept(); });
    await page.goto('/?brojanje=ne');
    await page.goto(t.product);
    await addButton(page, 'sr').click();
    await page.waitForTimeout(500);
    expect(sent).toEqual([]);
    await page.goto('/?brojanje=da');
    await page.goto(t.about);
    await expect.poll(() => events(sent)).toEqual(['visit']);
    expect(messages).toHaveLength(2);
});

test('an automated browser is not counted and a counter that does not work disturbs nothing', async ({ page, browser }) => {
    const sent = await watch(page, false);
    await page.goto(t.product);
    await addButton(page, 'sr').click();
    await expect(page.getByRole('status').filter({ hasText: t.added })).toBeAttached();
    expect(sent).toEqual([]);

    const other = await browser.newPage();
    const errors: string[] = [];
    let refused = 0;
    other.on('pageerror', error => errors.push(error.message));
    await other.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
    await other.route(url => url.hostname !== '127.0.0.1', route => { if (route.request().url().endsWith('/stats')) refused++; return route.abort(); });
    await other.goto(`http://127.0.0.1:3100${t.product}`);
    await addButton(other, 'sr').click();
    await expect(other.getByRole('button', { name: t.cart })).toContainText('1');
    await expect.poll(() => refused).toBeGreaterThan(1);
    expect(errors).toEqual([]);
    await other.close();
});
