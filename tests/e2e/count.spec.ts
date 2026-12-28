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

const story = { utm_source: 'instagram', utm_medium: 'story', utm_campaign: 'novogodišnje mašne' };
const storyLink = (path: string) => `${path}?${new URLSearchParams(story)}`;
const marks = (page: Page) => Object.fromEntries(new URL(page.url()).searchParams);

const order = async (page: Page) => {
    await page.locator('#email_address').fill('test@example.invalid');
    await submitForm(page);
    await chooseDelivery(page);
    for (const [name, value] of Object.entries({ phone_number: '691112222', first_name: 'Test', last_name: 'Kupac', address: 'Ulica 1', city: 'Beograd', postal_code: '11000' })) await page.locator(`#${name}`).fill(value);
    await submitForm(page);
};
const watchOrders = async (page: Page) => {
    const orders: Record<string, unknown>[] = [];
    await page.route('**/orders/create', route => {
        orders.push(route.request().postDataJSON());
        return route.fulfill({ status: 201, json: { order_number: 'K7M4X' } });
    });
    return orders;
};

test('a visit is counted once, with its source', async ({ page, context }) => {
    const sent = await watch(page);
    await page.goto('/?utm_source=ig&utm_medium=paid&utm_campaign=120&utm_content=340&email=ana@example.invalid');
    await expect.poll(() => sent).toEqual([{ event: 'visit', utm_source: 'ig', utm_medium: 'paid', utm_campaign: '120', utm_content: '340', referrer: '' }]);
    // Not page.reload(): in Firefox it is reported as a new navigation, unlike a real reload.
    const reloaded = page.waitForEvent('load');
    await page.evaluate(() => { window.location.reload(); });
    await reloaded;
    await page.getByRole('contentinfo').getByRole('link', { name: 'Uslovi korišćenja' }).click(); // Inside the shop
    await page.waitForURL(url => url.pathname === '/uslovi-koriscenja');
    expect(marks(page)).toEqual({ utm_source: 'ig', utm_medium: 'paid', utm_campaign: '120', utm_content: '340' }); // Nothing else from the link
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

    await order(page);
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

test('the name of a Story goes with the visitor to the order and is not stored', async ({ page, context }) => {
    const sent = await watch(page);
    const orders = await watchOrders(page);
    await page.goto(`${storyLink('/')}&email=ana@example.invalid`);
    await expect.poll(() => sent).toEqual([{ event: 'visit', referrer: '', ...story }]);

    await page.evaluate(() => { document.body.dataset.same = 'yes'; });
    await page.getByRole('main').locator('a[href^="#"]').first().click(); // To the categories on the same page
    await expect(page).toHaveURL(/#/);
    await expect(page.locator('body')).toHaveAttribute('data-same', 'yes');

    await page.getByRole('main').locator(`a[href="${t.category}"]`).first().click();
    await page.waitForURL(url => url.pathname === t.category);
    expect(marks(page)).toEqual(story);
    await page.getByRole('button', { name: t.search, exact: true }).click();
    await page.getByRole('dialog').getByRole('combobox').fill(t.productName);
    await page.getByRole('option').first().click();
    await page.waitForURL(url => url.pathname === t.product);
    expect(marks(page)).toEqual(story);
    await addButton(page, 'sr').click();
    await page.getByRole('button', { name: t.cart }).click();
    const checkout = page.getByRole('dialog').getByRole('link', { name: t.toCheckout });
    await checkout.focus();
    await checkout.press('Enter');
    await page.waitForURL(url => url.pathname === t.checkout);
    expect(marks(page)).toEqual(story);
    await expect.poll(() => events(sent)).toEqual(['visit', 'view_product', 'add_to_cart:product', 'view_cart:header', 'begin_checkout']);
    expect(sent[2]).toEqual({ event: 'add_to_cart', product_id: 9001, detail: 'product', ...story });
    expect(sent[4]).toEqual({ event: 'begin_checkout', ...story });

    await order(page);
    await page.getByRole('button', { name: 'Nazad na početnu stranu' }).click();
    await page.waitForURL(url => url.pathname === '/');
    expect(marks(page)).toEqual(story);
    expect(orders).toHaveLength(1);
    expect(orders[0].link).toEqual(story);
    expect(events(sent).filter(event => event === 'visit')).toHaveLength(1);

    expect(await context.cookies()).toEqual([]);
    const stored = await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }]));
    expect(stored).toContain('customer'); // The order did store something, only not the link
    expect(stored).not.toMatch(/instagram|story|novogod/);
});

test('the name of a Story survives another language, a new tab and a click before the page is ready', async ({ page }) => {
    const sent = await watch(page);
    await page.goto(storyLink(t.about));
    await page.getByRole('button', { name: t.language }).click();
    await page.getByRole('menuitem').click();
    await page.waitForURL(url => url.pathname === texts.en.home);
    expect(marks(page)).toEqual(story);

    const terms = page.getByRole('contentinfo').getByRole('link', { name: 'Terms of use' });
    await terms.dispatchEvent('pointerdown'); // A long press or another mouse button opens a new tab without a click
    await expect(terms).toHaveAttribute('href', /utm_campaign=novogodi/);
    const outside = page.locator('a[href^="mailto:"], a[href*="instagram.com"]');
    expect(await outside.count()).toBeGreaterThan(0);
    for (const link of await outside.all()) {
        await link.dispatchEvent('pointerdown');
        expect(await link.getAttribute('href')).not.toContain('utm_');
    }

    await page.evaluate(path => { window.location.href = path; }, t.product); // As before the script that keeps the marks has started
    await page.waitForURL(url => url.pathname === t.product);
    expect(marks(page)).toEqual({});
    await addButton(page, 'sr').click();
    await expect.poll(() => sent.at(-1)).toEqual({ event: 'add_to_cart', product_id: 9001, detail: 'product', ...story });
    await page.getByRole('contentinfo').getByRole('link', { name: 'Uslovi korišćenja' }).click();
    await page.waitForURL(url => url.pathname === '/uslovi-koriscenja');
    expect(marks(page)).toEqual(story);
});

test('without a marked link the addresses stay clean, and an owner who is not counted sends no link', async ({ page }) => {
    await watch(page);
    const orders = await watchOrders(page);
    page.on('dialog', dialog => dialog.accept());
    for (const start of [t.product, `${t.product}?brojanje=ne&utm_source=instagram&utm_medium=story`]) {
        await page.goto(start);
        await addButton(page, 'sr').click();
        await expect(page.getByRole('button', { name: t.cart })).toContainText('1');
        await page.goto(t.checkout);
        await order(page);
        await expect(page.getByText('Broj porudžbine: K7M4X')).toBeVisible();
        expect(marks(page)).toEqual({});
    }
    expect(orders).toHaveLength(2);
    expect(orders[0].link).toEqual({});
    expect(orders[1]).not.toHaveProperty('link');
});
