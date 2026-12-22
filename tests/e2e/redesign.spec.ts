import { addButton, chooseDelivery, expect, locales, submitForm, readCart, skipPageCache, test, texts } from './shop';
import { localPhone } from '../../src/app/helpers/localPhone';
import { sharedAnswers } from '../../src/app/helpers/sharedAnswers';

const noSideScroll = () => document.documentElement.scrollWidth <= innerWidth;

test.describe('number of categories', () => {
    test.afterEach(async ({ request }) => {
        await request.get('http://127.0.0.1:4010/test/categories?count=5');
    });

    // Tiles in each row on a desktop and on a tablet; a phone always has two in a row.
    const rows: Record<number, { desktop: number[], tablet: number[] }> = {
        1: { desktop: [1], tablet: [1] },
        2: { desktop: [2], tablet: [2] },
        3: { desktop: [3], tablet: [3] },
        4: { desktop: [4], tablet: [4] },
        5: { desktop: [5], tablet: [3, 2] },
        6: { desktop: [3, 3], tablet: [3, 3] },
        7: { desktop: [4, 3], tablet: [4, 3] },
        9: { desktop: [5, 4], tablet: [3, 3, 3] },
        12: { desktop: [4, 4, 4], tablet: [4, 4, 4] }
    };

    for (const [count, expected] of Object.entries(rows)) {
        test(`${count} categories are laid out evenly`, async ({ page, request }) => {
            const total = Number(count);
            await request.get(`http://127.0.0.1:4010/test/categories?count=${total}`);
            await skipPageCache(page);
            const phone = [...Array(Math.floor(total / 2)).fill(2), ...(total % 2 ? [1] : [])];
            for (const locale of locales) {
                await page.goto(texts[locale].home);
                const section = page.getByRole('region', { name: texts[locale].categories });
                const tiles = section.getByRole('listitem');
                await expect(tiles).toHaveCount(total);
                for (const [width, layout, maxShare] of [[1440, expected.desktop, 0.26], [800, expected.tablet, 0.51], [390, phone, 0.5], [320, phone, 0.5]] as const) {
                    await page.setViewportSize({ width, height: 900 });
                    const boxes = await tiles.evaluateAll(items => items.map(item => {
                        const { x, y, width } = item.getBoundingClientRect();
                        return { x, y: Math.round(y), width };
                    }));
                    const ys = Array.from(new Set(boxes.map(box => box.y)));
                    expect(ys.map(y => boxes.filter(box => box.y === y).length), `${total} at ${width}px`).toEqual(layout);
                    for (const y of ys) { // every row is centered
                        const row = boxes.filter(box => box.y === y);
                        const left = row[0].x;
                        const right = width - row[row.length - 1].x - row[row.length - 1].width;
                        expect(Math.abs(left - right)).toBeLessThan(20); // a visible scrollbar shifts the center
                    }
                    for (const box of boxes) expect(box.width / width).toBeLessThanOrEqual(maxShare);
                    // All pictures have one size, in the same shape as on the product cards.
                    const shapes = await tiles.locator('a > span:first-child').evaluateAll(items => items.map(item => item.clientWidth / item.clientHeight));
                    for (const shape of shapes) expect(Math.abs(shape - 4 / 5)).toBeLessThan(0.01);
                    expect(Math.max(...boxes.map(box => box.width)) - Math.min(...boxes.map(box => box.width))).toBeLessThan(1);
                    if (width === 1440) { // the row fills the page, but a tile is at most a quarter of it
                        const columns = layout[0];
                        expect(Math.abs(boxes[0].width - Math.min((1216 - 24 * (columns - 1)) / columns, 286))).toBeLessThan(1);
                    }
                    expect(await page.evaluate(noSideScroll)).toBeTruthy();
                }
            }
            // The same categories, also in the menu.
            for (const width of [1440, 320]) {
                await page.setViewportSize({ width, height: 900 });
                await page.getByRole('button', { name: texts.en.catalog, exact: true }).click();
                const panel = page.locator('[id^="headlessui-popover-panel-"]');
                await expect(panel.getByRole('link')).toHaveCount(total);
                expect(await page.evaluate(noSideScroll)).toBeTruthy();
                await page.keyboard.press('Escape');
                await expect(panel).toBeHidden();
            }
        });
    }

    test('a shop without categories hides everything about them', async ({ page, request }) => {
        await request.get('http://127.0.0.1:4010/test/categories?count=0');
        await skipPageCache(page);
        for (const locale of locales) {
            const t = texts[locale];
            await page.goto(t.home);
            await expect(page.getByRole('heading', { name: t.featured, exact: true })).toBeVisible();
            await expect(page.getByRole('heading', { name: t.categories, exact: true })).toHaveCount(0);
            await expect(page.getByRole('button', { name: t.catalog, exact: true })).toHaveCount(0);
            await expect(page.getByRole('link', { name: locale === 'sr' ? 'Pogledaj kategorije' : 'Browse categories' })).toHaveCount(0);
        }
    });
});

test('a phone number never repeats the country code', () => {
    for (const written of ['691112222', '0691112222', '381691112222', '3810691112222',
        '+381691112222', '+381 69 111-2222', '00381691112222', '069/111-2222']) {
        expect(localPhone(written, '381'), written).toBe('691112222');
    }
    // Landline 038 1234567: here 381 is part of the number.
    for (const written of ['0381234567', '381234567', '381381234567', '+381381234567']) {
        expect(localPhone(written, '381'), written).toBe('381234567');
    }
    expect(localPhone('+49 151 2345678', '381')).toBe('+491512345678');
    expect(localPhone('', '381')).toBe('');
});

test('visitors share one answer, and the last good one stays while the API fails', async () => {
    const gone = new Error('404');
    const shared = sharedAnswers(0.3, error => error === gone);
    const expire = () => new Promise(resolve => setTimeout(resolve, 350));
    let calls = 0;
    const read = (result: string | Error) => shared('sr products', async () => {
        calls++;
        if (result instanceof Error) throw result;
        return result;
    });
    expect(await Promise.all(['first', 'second', 'third'].map(read))).toEqual(['first', 'first', 'first']);
    await expire();
    expect(await read('new')).toBe('new');
    await expire();
    expect(await read(new Error('429'))).toBe('new');
    expect(await read('not asked for yet')).toBe('new');
    expect(calls).toBe(3);
    await expire();
    await expect(read(gone)).rejects.toThrow('404'); // a deleted product does not stay
    await expect(read(new Error('429'))).rejects.toThrow('429');
    expect(await read('back')).toBe('back'); // a failed first reading is not kept
});

test.describe('the API refuses requests', () => {
    test.afterEach(async ({ request }) => {
        await request.get('http://127.0.0.1:4010/test/refuse?on=false');
    });

    for (const locale of locales) {
        test(`${locale}: pages that were open before stay, a new one offers another try`, async ({ page, request }) => {
            const t = texts[locale];
            const pages = [[t.product, t.productName], [t.category, t.categoryName]];
            for (const [path] of pages) await page.goto(path);
            await request.get('http://127.0.0.1:4010/test/refuse?on=true');
            for (const [path, name] of pages) {
                await page.goto(path);
                await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
                await expect(page.getByRole('button', { name: t.catalog, exact: true })).toBeVisible();
            }
            await page.goto(t.product.replace('test-product', `unseen-${Date.now()}`));
            await expect(page.getByRole('heading', { name: locale === 'sr' ? 'Strana trenutno ne može da se učita' : 'This page cannot be loaded right now' })).toBeVisible();
            await expect(page.getByRole('button', { name: t.cart })).toBeVisible();
            expect(await page.evaluate(noSideScroll)).toBe(true);
            await request.get('http://127.0.0.1:4010/test/refuse?on=false');
            await page.getByRole('button', { name: locale === 'sr' ? 'Pokušaj ponovo' : 'Try again' }).click();
            await expect(page.getByRole('heading', { name: t.productName, level: 1 })).toBeVisible(); // the test API knows every product
        });
    }
});

for (const locale of locales) {
    const t = texts[locale];
    const order = {
        phone_number: '641234567', first_name: 'Test', last_name: 'Customer', address: 'Synthetic street 1', city: 'Test City', postal_code: '11000'
    };

    test(`${locale}: the whole checkout button in the cart works, also from the keyboard`, async ({ page }) => {
        await page.goto(t.simple);
        await addButton(page, locale).click();
        for (const way of ['edge', 'enter']) {
            await page.goto(t.simple);
            await page.getByRole('button', { name: t.cart }).click();
            const checkout = page.getByRole('dialog').getByRole('link', { name: t.toCheckout });
            if (way === 'edge') {
                await checkout.click({ position: { x: 4, y: 4 } });
            } else {
                await checkout.focus();
                await page.keyboard.press('Enter');
            }
            await expect(page).toHaveURL(new RegExp(`${t.checkout}$`));
        }
    });

    test(`${locale}: the phone is always typed in and sent without a repeated country code`, async ({ page }) => {
        const sent: { country_code: string; phone_number: string }[] = [];
        const saved = { ...order, phone_number: '3813810691112222', country: 'Serbia', apartment: '' };
        await page.route('**/customers/lookup', route => route.fulfill({ json: { exists: true, user: saved, shipping: saved } }));
        await page.route('**/orders/create', route => {
            sent.push(route.request().postDataJSON());
            return route.fulfill({ status: 500, json: {} });
        });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await expect(page.locator('#phone_number')).toHaveValue('');
        await expect(page.locator('#first_name')).toHaveValue(order.first_name);
        await chooseDelivery(page);
        await submitForm(page);
        await expect(page.locator('#phone_number')).toHaveAttribute('aria-invalid', 'true');
        expect(sent).toHaveLength(0);
        for (const typed of ['0691112222', '+381 69 111 2222']) {
            await page.locator('#phone_number').fill(typed);
            await submitForm(page);
            await page.getByRole('dialog').getByRole('button').click();
            await expect(page.getByRole('dialog')).toHaveCount(0);
        }
        expect(sent.map(data => data.country_code + data.phone_number)).toEqual(['381691112222', '381691112222']);
    });

    test(`${locale}: an order can be picked up in the shop for free`, async ({ page }) => {
        const sent: Record<string, string>[] = [];
        const saved = { ...order, country: 'Serbia', apartment: '3' };
        await page.route('**/customers/lookup', route => route.fulfill({ json: { exists: true, user: saved, shipping: saved } }));
        await page.route('**/orders/create', route => {
            sent.push(route.request().postDataJSON());
            return route.fulfill({ status: sent.length < 3 ? 500 : 201, json: {} });
        });
        await page.goto(t.simple); // 700
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        const delivery = page.getByRole('radio', { name: locale === 'sr' ? /^Dostava na adresu 550 RSD/ : /^Delivery to your address 550 RSD/ });
        const pickup = page.getByRole('radio', { name: locale === 'sr' ? /^Lično preuzimanje Besplatno Jovana Cvijića 39/ : /^Pickup Free Jovana Cvijića 39/ });
        const form = page.locator('form');
        for (const option of [delivery, pickup]) await expect(option).not.toBeChecked(); // the customer chooses
        await expect(form.getByText(locale === 'sr' ? 'Izaberite jedno da nastavite.' : 'Choose one to continue.')).toBeVisible();
        for (const later of ['#address', '#note', 'button[type="submit"]']) await expect(form.locator(later)).toHaveCount(0);
        await expect(page.locator('#phone_number')).toBeFocused();
        await page.keyboard.press('Enter'); // without the order button there is nothing to send
        await expect(form.locator('[aria-invalid="true"]')).toHaveCount(0);
        await pickup.scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        await pickup.click({ delay: 300 }); // a slow click from the empty phone: its error must not move the option away
        await expect(pickup).toBeChecked();
        await delivery.click();
        await expect(form).toContainText('1.250 RSD');
        await page.locator('#address').fill('');
        await page.locator('#phone_number').fill('691112222');
        await submitForm(page);
        await expect(page.locator('#address')).toHaveAttribute('aria-invalid', 'true');
        expect(sent).toHaveLength(0);

        await pickup.check();
        for (const name of ['address', 'apartment', 'city', 'postal_code']) await expect(page.locator(`#${name}`)).toHaveCount(0);
        await expect(form).toContainText('700 RSD');
        await expect(form).not.toContainText('1.250 RSD');
        await expect(form.getByText(locale === 'sr' ? 'Sačekajte naš poziv' : 'Please wait for our call')).toBeVisible();
        await expect(form.getByText(locale === 'sr' ? 'prenosom na račun' : 'bank transfer')).toBeVisible();
        expect(await page.evaluate(noSideScroll)).toBe(true);
        await page.getByRole('button', { name: t.cart }).click(); // the cart shows the same total
        const cart = page.getByRole('dialog');
        await expect(cart.getByText(locale === 'sr' ? 'Lično preuzimanje' : 'Pickup', { exact: true })).toBeVisible();
        await expect(cart).not.toContainText('550 RSD');
        await page.keyboard.press('Escape');
        await expect(cart).toHaveCount(0);
        await submitForm(page);
        await cart.getByRole('button').click();

        await delivery.check(); // back to delivery: the address is still there and needed
        await expect(page.locator('#city')).toHaveValue(order.city);
        await page.locator('#address').fill('Nova 1');
        await submitForm(page);
        await cart.getByRole('button').click();
        await pickup.check();
        await submitForm(page);
        await expect(cart).toContainText(locale === 'sr' ? 'dogovorimo vreme preuzimanja' : 'arrange the pickup time');
        expect(sent.map(data => [data.delivery_method, data.address, data.city, data.postal_code, data.apartment, data.phone_number])).toEqual([
            ['pickup', '', '', '', '', '691112222'],
            ['delivery', 'Nova 1', order.city, order.postal_code, '3', '691112222'],
            ['pickup', '', '', '', '', '691112222']
        ]);
    });

    test(`${locale}: the note is optional, in several lines, and sent with the order`, async ({ page }) => {
        const sent: { note: string }[] = [];
        await page.route('**/orders/create', route => {
            sent.push(route.request().postDataJSON());
            return route.fulfill({ status: sent.length === 1 ? 500 : 201, json: {} });
        });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await chooseDelivery(page);
        for (const [name, value] of Object.entries(order)) await page.locator(`#${name}`).fill(value);
        const note = page.getByRole('textbox', { name: locale === 'sr' ? /^Napomena/ : /^Note/ });
        await expect(note).toHaveJSProperty('tagName', 'TEXTAREA');
        await submitForm(page);
        await page.getByRole('dialog').getByRole('button').click();
        await note.fill('a'.repeat(1100));
        await expect(note).toHaveValue('a'.repeat(1000));
        await note.fill('');
        await note.pressSequentially('Prvi red');
        await note.press('Enter');
        await note.pressSequentially('Drugi red');
        expect(await page.evaluate(noSideScroll)).toBe(true);
        expect(sent).toHaveLength(1); // Enter adds a line and does not send
        await submitForm(page);
        await expect(page.getByRole('dialog').getByRole('button')).toBeVisible();
        expect(sent.map(data => data.note)).toEqual(['', 'Prvi red\nDrugi red']);
    });

    test(`${locale}: a product without sizes goes to the cart right from its card`, async ({ page }) => {
        for (const path of [t.home, t.category]) {
            await page.goto(path);
            const card = page.getByRole('article').filter({ hasText: t.simpleName });
            await expect(card.getByRole('button')).toHaveText(t.add);
            await card.getByRole('button').click();
            await expect(card.getByRole('button')).toHaveText(t.added);
            await expect(page).toHaveURL(new RegExp(`${path}$`));
            await expect(card.getByRole('button')).toHaveText(t.add);
        }
        const cart = await readCart(page);
        expect(cart.order_lines).toHaveLength(1);
        expect(cart.order_lines[0]).toMatchObject({ id: 9002, quantity: 2, price: 700 });
        expect(cart.subTotal).toBe(1400);
        // The same product added from its own page joins the same line.
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await expect.poll(async () => (await readCart(page)).subTotal).toBe(2100);
        expect((await readCart(page)).order_lines).toHaveLength(1);
    });

    test(`${locale}: a product with sizes asks for the size first`, async ({ page }) => {
        await page.goto(t.category);
        const card = page.getByRole('article').filter({ hasText: t.productName });
        await expect(card.getByRole('button')).toHaveText(t.add);
        await card.getByRole('button').click();
        const dialog = page.getByRole('dialog');
        await expect(dialog.getByRole('heading', { name: t.productName })).toBeVisible();
        expect((await readCart(page)).order_lines).toHaveLength(0);
        await page.keyboard.press('Escape');
        await expect(dialog).toHaveCount(0);
        expect((await readCart(page)).order_lines).toHaveLength(0);
        await card.getByRole('button').click();
        await dialog.getByRole('button', { name: /^Large/ }).click();
        await dialog.getByRole('button', { name: t.add, exact: true }).click();
        await expect(dialog).toHaveCount(0);
        await expect.poll(async () => (await readCart(page)).subTotal).toBe(1300);
        expect((await readCart(page)).order_lines[0].modifiers['10'].id).toBe(102);
        await page.goto(t.product);
        await page.getByRole('group', { name: 'Size' }).getByRole('button', { name: /^Large/ }).click();
        await addButton(page, locale).click();
        await expect.poll(async () => (await readCart(page)).order_lines[0].quantity).toBe(2);
        expect((await readCart(page)).order_lines).toHaveLength(1);
    });

    test(`${locale}: a failed read on a card shows a message and can be repeated`, async ({ page }) => {
        await page.goto(t.category);
        await page.route('**/products/find-by-slug/**', route => route.fulfill({ status: 500, json: {} }));
        const card = page.getByRole('article').filter({ hasText: t.simpleName });
        await card.getByRole('button').click();
        await expect(card.getByRole('alert')).toBeVisible();
        expect((await readCart(page)).order_lines).toHaveLength(0);
        await page.unroute('**/products/find-by-slug/**');
        await card.getByRole('button').click();
        await expect(card.getByRole('alert')).toHaveCount(0);
        await expect.poll(async () => (await readCart(page)).order_lines.length).toBe(1);
    });

    test(`${locale}: the image and the name of a card are one link`, async ({ page }) => {
        await page.goto(t.category);
        const card = page.getByRole('article').filter({ hasText: t.simpleName });
        await expect(card.getByRole('link')).toHaveCount(1);
        await card.locator('img').click();
        await expect(page).toHaveURL(new RegExp(`${t.simple}$`));
        await page.goBack();
        await card.getByRole('heading', { name: t.simpleName }).click();
        await expect(page).toHaveURL(new RegExp(`${t.simple}$`));
    });

    test(`${locale}: a cart saved by the previous version still works`, async ({ page }) => {
        await page.goto(t.about);
        await page.evaluate(() => {
            const image = { id: 1, alt: 'Old', path: '/storage/test-image.png', thumbnail_path: '/storage/test-image.png' };
            localStorage.setItem('cart', JSON.stringify({
                order_lines: [
                    { id: 9001, slug: 'test-product', name: 'Old with size', price: 1000, product_image: image, quantity: '2', modifiers: { 10: { id: 101, value: 'Small', description: '', price: '100' } } },
                    { id: 9002, slug: 'test-simple', name: 'Old simple', price: 700, product_image: image, quantity: 1, modifiers: {} }
                ],
                subTotal: 2900,
                shipping: 500
            }));
        });
        await page.reload();
        const open = page.getByRole('button', { name: t.cart });
        await expect(open).toHaveText(/3$/);
        await open.click();
        const dialog = page.getByRole('dialog');
        await dialog.getByRole('button', { name: new RegExp(`${t.increase.source}: Old with size`) }).click();
        await expect.poll(async () => (await readCart(page)).subTotal).toBe(4000);
        expect((await readCart(page)).order_lines[0].quantity).toBe(3);
        await expect(dialog).toContainText('4.550 RSD');
    });

    test(`${locale}: delivery is 550 RSD below 6.000 and free from 6.000`, async ({ page }) => {
        const free = locale === 'sr' ? 'Besplatna' : 'Free';
        await page.goto(t.product); // 1.100 with the first size
        await addButton(page, locale).click();
        await page.getByRole('button', { name: t.cart }).click();
        const dialog = page.getByRole('dialog');
        const increase = dialog.getByRole('button', { name: t.increase });
        for (let i = 0; i < 4; i++) await increase.click();
        await expect(dialog).toContainText(locale === 'sr' ? 'Još 500 RSD' : 'Only 500 RSD'); // 5.500 so far
        await expect(dialog).toContainText('6.050 RSD');
        await expect(dialog.getByText(free, { exact: true })).toHaveCount(0);
        await increase.click();
        await expect(dialog.getByText(free, { exact: true })).toBeVisible();
        await expect(dialog).toContainText('6.600 RSD');
        await increase.click();
        await increase.click();
        await expect(increase).toBeDisabled(); // at most 8 pieces, as before
    });

    test(`${locale}: the order form explains every wrong field and does not send`, async ({ page }) => {
        let sent = 0;
        await page.route('**/orders/create', route => { sent++; return route.fulfill({ json: {} }); });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        const submit = page.locator('form button[type="submit"]');
        await submitForm(page);
        await expect(page.locator('#email_address')).toBeFocused();
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await expect(page.locator('#phone_number')).toBeFocused();
        await chooseDelivery(page);
        await submit.click({ delay: 300 }); // a slow click: the button must not move away meanwhile
        await expect(page.locator('form [aria-invalid="true"]')).toHaveCount(6);
        const messages = await page.locator('form [id$="-error"]').allInnerTexts();
        expect(new Set(messages).size).toBe(6);
        await expect(page.locator('#phone_number')).toBeFocused();
        for (const [name, value] of Object.entries(order)) await page.locator(`#${name}`).fill(value);
        await expect(page.locator('form [aria-invalid="true"]')).toHaveCount(0);
        expect(sent).toBe(0);
    });

    test(`${locale}: an order is sent once while the button waits`, async ({ page }) => {
        let sent = 0;
        await page.route('**/orders/create', async route => {
            sent++;
            await new Promise(resolve => setTimeout(resolve, 1500));
            await route.fulfill({ json: {} });
        });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        const submit = page.locator('form button[type="submit"]');
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await chooseDelivery(page);
        for (const [name, value] of Object.entries(order)) await page.locator(`#${name}`).fill(value);
        await submitForm(page);
        await expect(submit).toBeDisabled();
        await expect(submit).toHaveText(locale === 'sr' ? 'Šaljemo…' : 'Sending…');
        await page.locator('#city').press('Enter');
        await expect(page.getByRole('dialog').getByRole('button')).toBeVisible();
        expect(sent).toBe(1);
    });

    test(`${locale}: a product deleted in the meantime is named and can be removed from the cart`, async ({ page }) => {
        const sent: { order_lines: unknown[] }[] = [];
        await page.route('**/orders/create', route => {
            sent.push(route.request().postDataJSON());
            return sent.length > 1 ? route.fulfill({ status: 201, json: [] }) : route.fulfill({
                status: 422, json: { message: 'Invalid', errors: { 'order_lines.1.product_id': ['The selected product is invalid.'] } }
            });
        });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await page.goto(t.product);
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await chooseDelivery(page);
        for (const [name, value] of Object.entries(order)) await page.locator(`#${name}`).fill(value);
        await submitForm(page);

        const dialog = page.getByRole('dialog');
        await expect(dialog.getByRole('heading')).toHaveText(locale === 'sr' ? 'Nije više u prodaji' : 'No longer for sale');
        await expect(dialog.getByRole('listitem')).toHaveText([t.productName]);
        expect(await page.evaluate(noSideScroll)).toBe(true);
        expect((await readCart(page)).order_lines).toHaveLength(2); // Nothing disappears before the customer agrees
        await dialog.getByRole('button', { name: locale === 'sr' ? 'Izbaci iz korpe' : 'Remove from cart' }).click();
        await expect(dialog).toHaveCount(0);
        expect((await readCart(page)).order_lines.map((line: { name: string }) => line.name)).toEqual([t.simpleName]);
        await expect(page.locator('#first_name')).toHaveValue(order.first_name);

        await submitForm(page);
        await expect(dialog.getByRole('heading')).toHaveText(locale === 'sr' ? 'Uspešna porudžbina!' : 'Successful order!');
        expect(sent.map(data => data.order_lines.length)).toEqual([2, 1]);
    });

    test(`${locale}: an emptied cart is not sent as an order`, async ({ page }) => {
        let sent = 0;
        await page.route('**/orders/create', route => { sent++; return route.fulfill({ json: {} }); });
        await page.goto(t.checkout);
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await chooseDelivery(page);
        for (const [name, value] of Object.entries(order)) await page.locator(`#${name}`).fill(value);
        await submitForm(page);
        await expect(page.getByRole('dialog').getByText(t.emptyCart)).toBeVisible();
        expect(sent).toBe(0);
    });

    test(`${locale}: pages say their language and link to the terms and the contact`, async ({ page }) => {
        const terms = locale === 'sr' ? '/uslovi-koriscenja' : '/terms';
        for (const path of [t.home, t.category, t.product, t.checkout, t.about]) {
            await page.goto(path);
            await expect(page.getByRole('navigation', { name: t.navigation })).toBeVisible();
            await expect(page.locator('html')).toHaveAttribute('lang', locale === 'sr' ? 'sr-Latn' : 'en');
            await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
            expect(await page.getByRole('heading', { level: 1 }).evaluate(element => getComputedStyle(element).fontFamily)).toContain('Inter');
            const text = await page.locator('body').innerText();
            expect(text).not.toMatch(/\[[A-ZČĆŠŽĐ :]+\]|undefined|NaN|\brsd\b/);
            expect(text).not.toMatch(/dugoročn|long-term|prirodn\w* materijal|natural materials/i);
            await expect(page.locator(`a[href="${terms}"]`).last()).toBeVisible();
            await expect(page.locator('footer a[href="mailto:sladesignns@gmail.com"]')).toBeVisible();
        }
        await page.goto(terms);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(locale === 'sr' ? 'Uslovi korišćenja' : 'Terms of use');
        await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveCount(12);
        await expect(page.getByRole('main')).toContainText(locale === 'sr' ? 'u roku od 14 dana od dana kada ste primili' : 'within 14 days of the day you received');
        expect(await page.locator('body').innerText()).not.toMatch(/##|\]\(/);
        await expect(page.getByRole('main').getByRole('link', { name: /Post Express/ })).toHaveAttribute('href', /^http:\/\/www\.postexpress\.rs\/.+cenovnik/);
        await expect(page.getByRole('main').getByRole('link', { name: locale === 'sr' ? 'sajtu Pošte Srbije' : 'Serbian post office website' }))
            .toHaveAttribute('href', `https://www.posta.rs/${locale === 'sr' ? 'lat' : 'eng'}/alati/pracenje-posiljke.aspx`);
        await expect(page.getByRole('main')).toContainText(locale === 'sr' ? 'Za nesaobraznost proizvoda odgovaramo u skladu sa zakonom.' : 'responsible for any lack of conformity');
    });

    test(`${locale}: nothing overflows a 320px screen`, async ({ page }) => {
        await page.setViewportSize({ width: 320, height: 640 });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        for (const path of [t.home, t.category, t.product, t.checkout, t.about, locale === 'sr' ? '/uslovi-koriscenja' : '/terms']) {
            await page.goto(path);
            await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
            expect(await page.evaluate(noSideScroll), path).toBeTruthy();
        }
        await page.getByRole('button', { name: t.cart }).click();
        await expect(page.getByRole('dialog').getByRole('link', { name: t.toCheckout })).toBeVisible();
        expect(await page.evaluate(noSideScroll)).toBeTruthy();
    });

    test(`${locale}: search can be retried after an error`, async ({ page }) => {
        await page.route('**/products-and-categories', route => route.fulfill({ status: 500, json: {} }));
        await page.goto(t.home);
        await page.getByRole('button', { name: t.search, exact: true }).click();
        const dialog = page.getByRole('dialog');
        await expect(dialog.getByRole('status')).toContainText(locale === 'sr' ? 'Pretraga trenutno ne radi.' : 'Search is not working at the moment.');
        await page.unroute('**/products-and-categories');
        await dialog.getByRole('button', { name: locale === 'sr' ? 'Pokušaj ponovo' : 'Try again' }).click();
        await page.getByRole('combobox').fill(t.categoryName);
        await page.getByRole('option', { name: t.categoryName }).click();
        await expect(page).toHaveURL(new RegExp(`${t.category}$`));
    });
}

test('unknown addresses show the 404 page', async ({ page }) => {
    expect((await page.goto('/nema-me'))?.status()).toBe(404);
    await expect(page.getByText('This page could not be found.')).toBeVisible();
});
