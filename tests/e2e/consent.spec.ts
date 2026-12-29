import type { Locator, Page } from '@playwright/test';
import { addButton, chooseDelivery, expect, locales, submitForm, test, texts } from './shop';

const words = {
    sr: { title: 'Smemo li da pratimo vaše posete?', yes: 'Prihvatam', no: 'Ne prihvatam', change: 'Promeni pristanak', accepted: 'Trenutno: prihvaćeno.', refused: 'Trenutno: nije prihvaćeno.', more: 'Više o tome', kept: 'Kupovina je ista i kada ne prihvatite.', terms: 'uslovima korišćenja', page: '/uslovi-koriscenja' },
    en: { title: 'May we follow your visits?', yes: 'Accept', no: 'Do not accept', change: 'Change consent', accepted: 'Now: accepted.', refused: 'Now: not accepted.', more: 'More about this', kept: 'Shopping is the same if you do not accept.', terms: 'terms of use', page: '/terms' }
};
const t = texts.sr;
const DAY = 86400000;

const story = { utm_source: 'instagram', utm_medium: 'story', utm_campaign: 'test-tag' };
const reel = { utm_source: 'instagram', utm_medium: 'reel', utm_campaign: 'second-tag' };
const withMarks = (path: string, marks: Record<string, string> = story) => `${path}?${new URLSearchParams(marks)}`;

const question = (page: Page, locale: 'sr' | 'en' = 'sr') => page.getByRole('region', { name: words[locale].title });
const answer = (page: Page, value: 'yes' | 'no', locale: 'sr' | 'en' = 'sr') => question(page, locale).getByRole('button', { name: words[locale][value], exact: true }).click();
const change = (page: Page, locale: 'sr' | 'en' = 'sr') => page.getByRole('contentinfo').getByRole('button', { name: words[locale].change });
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('link') || 'null'));
const storedKeys = (page: Page) => page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)].sort());

// What is drawn at the top and at the bottom of the element belongs to it, so nothing lies over it.
const expectUncovered = (target: Locator) => expect.poll(() => target.evaluate(element => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return [y + 1, y + height - 1].every(edge => element.contains(document.elementFromPoint(x + width / 2, edge)));
})).toBe(true);

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

// Collects the IDs whose history the shop asks to delete.
const watchForgotten = async (page: Page, answers: number[] = []) => {
    const forgotten: (string | null)[] = [];
    await page.route('**/api/visitors/forget', route => {
        forgotten.push(route.request().postData());
        const status = answers.shift() ?? 204;
        return status ? route.fulfill({ status, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
    });
    return forgotten;
};

// Collects what the shop counts. Automated browsers are not counted, so the page must not see that it is one.
const watch = async (page: Page) => {
    const sent: Record<string, unknown>[] = [];
    await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
    await page.route('**/api/stats', route => {
        sent.push(JSON.parse(route.request().postData() ?? ''));
        return route.fulfill({ status: 204 });
    });
    return sent;
};

const order = async (page: Page) => {
    const sent = page.waitForRequest('**/orders/create');
    await page.goto(t.checkout);
    await page.locator('#email_address').fill('test@example.invalid');
    await submitForm(page);
    await chooseDelivery(page);
    for (const [name, value] of Object.entries({ phone_number: '691112222', first_name: 'Test', last_name: 'Kupac', address: 'Ulica 1', city: 'Beograd', postal_code: '11000' })) await page.locator(`#${name}`).fill(value);
    await submitForm(page);
    await expect(page.getByText('Broj porudžbine: K7M4X')).toBeVisible();
    const { link, visitor } = (await sent).postDataJSON();
    return { link, visitor };
};

for (const locale of locales) {
    test(`${locale}: a visitor with a tag is asked on every page until the answer, and nothing is stored before it`, async ({ page, context }) => {
        await page.goto(withMarks(texts[locale].home));
        await expect(question(page, locale)).toBeVisible();
        // The yes is larger, but the no is right below it, as readable as the question and large enough to press
        const [no, yes] = await Promise.all((['no', 'yes'] as const).map(name => question(page, locale).getByRole('button', { name: words[locale][name], exact: true }).evaluate(button => {
            const { fontSize, color, textDecorationLine } = getComputedStyle(button);
            const { top, bottom, height } = button.getBoundingClientRect();
            return { size: parseFloat(fontSize), look: [color, textDecorationLine], top, bottom, height };
        })));
        expect(yes.size).toBeGreaterThan(no.size);
        expect(no.size).toBeGreaterThanOrEqual(14);
        expect(no.look).toEqual([await page.locator('body').evaluate(body => getComputedStyle(body).color), 'underline']);
        expect(no.height).toBeGreaterThanOrEqual(44);
        expect(Math.abs(no.top - yes.bottom)).toBeLessThan(16);
        await expect(change(page, locale)).toHaveCount(0);

        await expect(question(page, locale).getByText(words[locale].kept)).toBeHidden();
        await question(page, locale).getByText(words[locale].more).click();
        await question(page, locale).getByText(words[locale].kept).scrollIntoViewIfNeeded();
        await expect(question(page, locale).getByText(words[locale].kept)).toBeInViewport();
        await question(page, locale).getByRole('link', { name: words[locale].terms }).click();
        await page.waitForURL(url => url.pathname === words[locale].page);
        await expect(page.getByRole('main')).toContainText(words[locale].kept);
        await expect(question(page, locale)).toBeVisible();
        expect(await storedKeys(page)).toEqual(['cart']);
        expect(await context.cookies()).toEqual([]);

        await page.goto(withMarks(texts[locale].checkout));
        await expect(page.getByRole('contentinfo')).toBeVisible();
        await page.waitForTimeout(500);
        await expect(question(page, locale)).toHaveCount(0);

        await page.goto(withMarks(texts[locale].about));
        await answer(page, 'no', locale);
        await expect(question(page, locale)).toHaveCount(0);
        await expect(change(page, locale)).toBeVisible();
    });
}

test('the question leaves room for the button for the cart and for the end of the page', async ({ page }) => {
    await page.goto(withMarks(t.product));
    await expect(question(page)).toBeVisible();
    await page.evaluate(() => window.scrollBy(0, 300)); // On a phone the question first covers the part below the photo
    await expectUncovered(addButton(page, 'sr'));
    await addButton(page, 'sr').click();
    await expect(page.getByRole('button', { name: t.cart })).toContainText('1');

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const last = page.getByRole('contentinfo').getByText(/Sla Design\. Sva prava/);
    await expect(last).toBeInViewport({ ratio: 1 });
    const [text, box] = await Promise.all([last.boundingBox(), question(page).boundingBox()]);
    expect(text!.y + text!.height).toBeLessThanOrEqual(box!.y);

    await answer(page, 'yes');
    await expect(question(page)).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).paddingBottom)).toBe('0px');
});

test('the question and all its details fit on small screens, with both buttons visible', async ({ page }) => {
    for (const [width, height] of [[320, 568], [667, 375]]) {
        await page.setViewportSize({ width, height });
        await page.goto(withMarks('/'));
        await question(page).getByText(words.sr.more).click();
        await expect(question(page).getByRole('link', { name: words.sr.terms })).toBeVisible();
        await expect(question(page)).toBeInViewport({ ratio: 1 });
        for (const name of ['no', 'yes'] as const) await expect(question(page).getByRole('button', { name: words.sr[name], exact: true })).toBeInViewport({ ratio: 1 });
        await question(page).getByRole('link', { name: words.sr.terms }).scrollIntoViewIfNeeded();
        await expect(question(page).getByRole('link', { name: words.sr.terms })).toBeInViewport({ ratio: 1 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

        await page.getByRole('button', { name: t.catalog }).click(); // A menu opens over the question
        const menu = page.getByRole('navigation', { name: t.navigation }).getByRole('list');
        await expect(menu).toBeInViewport();
        await expectUncovered(menu.getByRole('link').last());
    }
});

test('after a yes the visits and a later order without the link belong to the visitor and to the tag', async ({ page }) => {
    const sent = await watch(page);
    await page.goto(withMarks('/'));
    await answer(page, 'yes');
    await expect.poll(() => sent.map(({ event, detail }) => detail ?? event)).toEqual(['visit', 'yes']);
    const { answer: value, until, marks, marksUntil, visitor } = await saved(page);
    expect([value, marks]).toEqual(['yes', story]);
    expect(visitor).toMatch(ID);
    expect([until, marksUntil].map(time => Math.round((time - Date.now()) / DAY))).toEqual([365, 30]);
    expect(sent[0]).not.toHaveProperty('visitor'); // Before the answer
    expect(sent[1]).toEqual({ event: 'link_consent', detail: 'yes', visitor, ...story });
    sent.length = 0;

    await page.goto(t.product); // Another day, directly
    await addButton(page, 'sr').click();
    await expect.poll(() => sent).toEqual([
        { event: 'visit', referrer: '', visitor }, // Not a new visit of the Story
        { event: 'view_product', product_id: 9001, visitor, ...story },
        { event: 'add_to_cart', product_id: 9001, detail: 'product', visitor, ...story }
    ]);
    await expect(question(page)).toHaveCount(0);
    expect(new URL(page.url()).search).toBe('');
    expect(await order(page)).toEqual({ link: story, visitor });
});

test('a no keeps only the answer, is not asked about again and a later order has no link', async ({ page }) => {
    const sent = await watch(page);
    await page.goto(withMarks('/'));
    await answer(page, 'no');
    await expect.poll(() => sent.at(-1)).toMatchObject({ event: 'link_consent', detail: 'no' });
    const { until, ...rest } = await saved(page);
    expect(rest).toEqual({ answer: 'no' });
    expect(sent.filter(event => 'visitor' in event)).toEqual([]);
    expect(Math.round((until - Date.now()) / DAY)).toBe(365);

    await page.goto(withMarks(t.product, reel));
    await addButton(page, 'sr').click();
    await expect.poll(() => sent.at(-1)).toMatchObject({ event: 'add_to_cart', ...reel }); // The same visit is known from the address
    await expect(question(page)).toHaveCount(0);
    expect(await order(page)).toEqual({ link: {}, visitor: undefined });
    expect((await saved(page)).marks).toBeUndefined();
});

test('the consent is taken back and given again at the bottom of the page', async ({ page }) => {
    const forgotten = await watchForgotten(page);
    await page.goto(withMarks('/'));
    await answer(page, 'yes');
    const { visitor } = await saved(page);
    await page.goto(t.about);
    await change(page).click();
    await expect(question(page)).toContainText(words.sr.accepted);
    await expect(question(page)).toBeFocused();
    await answer(page, 'no');
    expect(await saved(page)).toMatchObject({ answer: 'no' });
    expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).not.toContain('test-tag');
    await expect.poll(() => forgotten).toEqual([visitor]);
    await expect.poll(() => page.evaluate(() => JSON.stringify({ ...localStorage }))).not.toContain(visitor);

    await change(page).click();
    await expect(question(page)).toContainText(words.sr.refused);
    await answer(page, 'yes');
    expect(await saved(page)).toMatchObject({ answer: 'yes' });
    const again = (await saved(page)).visitor;
    expect(again).toMatch(ID);
    expect(again).not.toBe(visitor);
    expect((await saved(page)).marks).toBeUndefined(); // This page was not opened by a link with a tag
    await page.goto(withMarks('/', reel));
    await expect.poll(async () => (await saved(page)).marks).toEqual(reel);
    expect((await saved(page)).visitor).toBe(again);
    await expect(question(page)).toHaveCount(0);
});

test('a new tag replaces the remembered one, a link without a tag does not, after 30 days it is forgotten, and after a year the visitor too', async ({ page }) => {
    const sent = await watch(page);
    await page.goto(withMarks('/'));
    await answer(page, 'yes');
    await page.goto(withMarks(t.about, reel));
    await expect.poll(async () => (await saved(page)).marks).toEqual(reel);

    await page.goto(withMarks(t.product, { utm_source: 'instagram', utm_medium: 'bio' }));
    await addButton(page, 'sr').click();
    await expect.poll(() => sent.at(-1)).toMatchObject({ event: 'add_to_cart', ...reel });
    expect((await saved(page)).marks).toEqual(reel);

    await page.clock.setFixedTime(Date.now() + 31 * DAY);
    await page.goto(t.product);
    await addButton(page, 'sr').click();
    const { visitor } = await saved(page);
    await expect.poll(() => sent.at(-1)).toEqual({ event: 'add_to_cart', product_id: 9001, detail: 'product', visitor });

    await page.clock.setFixedTime(Date.now() + 366 * DAY);
    await page.goto(t.product);
    await addButton(page, 'sr').click();
    await expect.poll(() => sent.at(-1)).toEqual({ event: 'add_to_cart', product_id: 9001, detail: 'product' });
    expect(await saved(page)).toBeNull();
    await expect(change(page)).toHaveCount(0);
    await page.goto(withMarks('/'));
    await expect(question(page)).toBeVisible();
});

test('nobody is asked without a valid tag or when the check does not work', async ({ page }) => {
    const checked: string[] = [];
    page.on('request', request => { if (request.url().includes('/link-tags/')) checked.push(new URL(request.url()).pathname); });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const marks of [{}, { utm_source: 'instagram', utm_medium: 'bio' }, { ...story, utm_campaign: 'unknown' }, { ...story, utm_campaign: 'ana@example.invalid' }]) {
        await page.goto(withMarks('/', marks as Record<string, string>));
        await expect(page.getByRole('contentinfo')).toBeVisible();
        await page.waitForTimeout(500);
        await expect(question(page)).toHaveCount(0);
    }
    expect(checked).toEqual(['/api/link-tags/unknown']); // The other names cannot be a tag

    for (const response of [{ status: 500, body: 'error' }, { status: 429, json: {} }, null]) {
        await page.route('**/api/link-tags/*', route => response ? route.fulfill(response) : route.abort());
        await page.goto(withMarks('/'));
        await expect(page.getByRole('contentinfo')).toBeVisible();
        await page.waitForTimeout(500);
        await expect(question(page)).toHaveCount(0);
        await page.unroute('**/api/link-tags/*');
    }
    expect(await storedKeys(page)).toEqual(['cart']);
    expect(errors).toEqual([]);
});

test('a consent that is taken back while the tag is being checked stays taken back', async ({ page }) => {
    await page.goto(withMarks('/'));
    await answer(page, 'yes');
    let finish = () => {};
    const wait = new Promise<void>(resolve => { finish = resolve; });
    await page.route('**/api/link-tags/*', async route => { await wait; await route.fulfill({ json: { valid: true } }); });
    await page.goto(withMarks('/', reel));
    await change(page).click();
    await answer(page, 'no');
    const checked = page.waitForResponse('**/api/link-tags/*');
    finish();
    await checked;
    await page.waitForTimeout(300);
    expect(await saved(page)).toMatchObject({ answer: 'no' });
    expect((await saved(page)).marks).toBeUndefined();
    await expect(question(page)).toHaveCount(0);
});

test('the deletion of the history is repeated until it succeeds, also after a new yes', async ({ page }) => {
    const forgotten = await watchForgotten(page, [0, 500, 204]);
    await page.goto(withMarks('/'));
    await answer(page, 'yes');
    const { visitor } = await saved(page);
    await change(page).click();
    await answer(page, 'no');
    await expect.poll(() => forgotten).toEqual([visitor]);
    await change(page).click();
    await answer(page, 'yes');
    const again = await saved(page);
    expect(again).toMatchObject({ answer: 'yes', withdrawn: visitor });
    expect(again.visitor).not.toBe(visitor);

    await page.goto(t.about); // The server answers with an error
    await expect.poll(() => forgotten).toEqual([visitor, visitor]);
    await page.goto(t.checkout);
    await expect.poll(() => forgotten).toEqual([visitor, visitor, visitor]);
    await expect.poll(async () => (await saved(page)).withdrawn).toBeUndefined();
    await page.goto(t.about);
    await page.waitForTimeout(500);
    expect(forgotten).toHaveLength(3);
    expect((await saved(page)).visitor).toBe(again.visitor);
});

test('a yes on a product page is sent with that product, and a yes to the older question does not count', async ({ page }) => {
    const sent = await watch(page);
    await page.goto(t.about);
    await page.evaluate(([marks, until]) => localStorage.setItem('link', JSON.stringify({ answer: 'yes', until, marks })), [story, Date.now() + DAY] as const);
    await page.goto(withMarks(t.product));
    await expect(question(page)).toBeVisible();
    await answer(page, 'yes');
    const { visitor } = await saved(page);
    await expect.poll(() => sent.at(-1)).toEqual({ event: 'link_consent', detail: 'yes', product_id: 9001, visitor, ...story });
});
