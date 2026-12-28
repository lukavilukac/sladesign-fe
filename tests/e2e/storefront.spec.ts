import { catalog as fixtureCatalog } from '../fixtures/catalog.mjs';
import { addButton, chooseDelivery, expect, locales, submitForm, readCart, readCustomer, saveCustomer, test, texts } from './shop';

for (const locale of locales) {
    const t = texts[locale];
    const { home, product, category, checkout } = t;

    test(`${locale}: homepage categories stay in even rows on small screens`, async ({ page, isMobile }) => {
        test.skip(!isMobile, 'Mobile category grid only');
        await page.goto(home);
        const section = page.getByRole('region', { name: t.categories });
        const cards = section.getByRole('listitem');
        await expect(cards).toHaveCount(5);
        // Two in a row on a phone with the odd last one in the middle; 3 + 2 on a tablet.
        for (const [width, inFirstRow] of [[320, 2], [390, 2], [768, 3]]) {
            await page.setViewportSize({ width, height: 844 });
            const boxes = await cards.evaluateAll(elements => elements.map(element => {
                const { x, y, width, right } = element.getBoundingClientRect();
                return { x, y, width, right };
            }));
            for (const box of boxes) {
                expect(box.x).toBeGreaterThanOrEqual(0);
                expect(box.right).toBeLessThanOrEqual(width);
            }
            for (const box of boxes) expect(Math.abs(box.width - boxes[0].width)).toBeLessThan(1);
            expect(boxes.filter(box => box.y === boxes[0].y)).toHaveLength(inFirstRow);
            if (width < 768) expect(Math.abs(boxes[4].x + boxes[4].width / 2 - width / 2)).toBeLessThan(1);
            expect(await section.evaluate(element => [element, ...Array.from(element.querySelectorAll('*'))].every(node => node.scrollWidth <= node.clientWidth + 1 || getComputedStyle(node).display === 'inline'))).toBeTruthy();
        }
        await cards.first().getByRole('link').click();
        await expect(page).toHaveURL(new RegExp(`${category}$`));
    });

    test(`${locale}: homepage section order and category description`, async ({ page }) => {
        const fixture = fixtureCatalog(locale);
        await page.goto(home);
        const categoriesHeading = page.getByRole('heading', { name: t.categories, exact: true });
        const trendingHeading = page.getByRole('heading', { name: t.featured, exact: true });
        await expect(categoriesHeading).toBeVisible();
        await expect(trendingHeading).toBeVisible();
        expect((await categoriesHeading.boundingBox())!.y).toBeLessThan((await trendingHeading.boundingBox())!.y);
        await page.goto(category);
        await expect(page.getByRole('heading', { name: fixture.category.name, exact: true })).toBeVisible();
        await expect(page).toHaveURL(new RegExp(`${category}$`));
        await expect(page.getByText(fixture.category.description, { exact: true })).toBeVisible();
        // Cards show the name, the price and the button; the product description belongs to the product page.
        await expect(page.getByRole('article').filter({ hasText: fixture.product.name })).toContainText('1.000 RSD');
        await expect(page.getByText(fixture.product.description, { exact: true })).toHaveCount(0);
        await page.goto(product);
        await expect(page.getByText(fixture.product.description, { exact: true })).toBeVisible();
    });

    test(`${locale}: mobile navigation fits in one row without a hamburger`, async ({ page, isMobile }) => {
        test.skip(!isMobile, 'Mobile navigation only');
        // Compile both routes before opening the browser to avoid dev-server reloads.
        await page.request.get(locale === 'sr' ? '/o-meni' : '/about');
        await page.request.get(home);
        await page.goto(home);
        const nav = page.getByRole('banner');
        const catalog = nav.getByRole('button', { name: t.catalog, exact: true });
        const about = nav.getByRole('link', { name: locale === 'sr' ? 'O meni' : 'About', exact: true });
        const search = nav.getByRole('button', { name: t.search, exact: true });
        const logo = nav.getByRole('link', { name: /^Sla Design/ });
        const language = nav.getByRole('button', { name: t.language });
        const cart = nav.getByRole('button', { name: t.cart });
        await expect(nav.getByRole('button', { name: 'Open menu' })).toHaveCount(0);
        for (const width of [320, 390, 768]) {
            await page.setViewportSize({ width, height: 844 });
            const boxes = [];
            for (const item of [logo, catalog, about, search, language, cart]) {
                await expect(item).toBeVisible();
                boxes.push((await item.boundingBox())!);
            }
            for (let index = 1; index < boxes.length; index++) {
                expect(boxes[index].x).toBeGreaterThanOrEqual(boxes[index - 1].x + boxes[index - 1].width - 0.5);
                expect(Math.abs(boxes[index].y + boxes[index].height / 2 - boxes[0].y - boxes[0].height / 2)).toBeLessThan(2);
            }
            for (const box of boxes.slice(1)) {
                expect(box.height).toBeGreaterThanOrEqual(44);
                expect(box.width).toBeGreaterThanOrEqual(width < 360 ? 40 : 44);
            }
            expect(boxes.at(-1)!.x + boxes.at(-1)!.width).toBeLessThanOrEqual(width);
            expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
        }
        await page.setViewportSize({ width: 390, height: 844 });
        await page.screenshot({ path: test.info().outputPath('mobile-navigation.png') });
        await catalog.click();
        const panel = page.locator('[id^="headlessui-popover-panel-"]');
        await expect(panel).toBeVisible();
        await expect(panel.getByRole('link').first()).toBeVisible();
        const rows = panel.getByRole('listitem');
        await expect(rows).toHaveCount(5);
        const rowBoxes = await rows.evaluateAll(elements => elements.map(element => {
            const { x, y, height } = element.getBoundingClientRect();
            return { x, y, height };
        }));
        for (let index = 1; index < rowBoxes.length; index++) {
            expect(rowBoxes[index].x).toBe(rowBoxes[0].x);
            expect(rowBoxes[index].y).toBeGreaterThanOrEqual(rowBoxes[index - 1].y + rowBoxes[index - 1].height);
        }
        for (const thumbnail of await panel.locator('img').all()) {
            const box = (await thumbnail.boundingBox())!;
            expect(box.width).toBe(32);
            expect(box.height).toBe(32);
        }
        await panel.screenshot({ path: test.info().outputPath('mobile-catalog.png') });
        await page.mouse.click(5, 839);
        await expect(panel).toBeHidden();
        await search.click();
        await expect(page.getByRole('combobox')).toBeVisible();
        await page.keyboard.press('Escape');
        await page.keyboard.press('Escape');
        await expect(page.getByRole('combobox')).toBeHidden();
        await language.click();
        await expect(page.getByRole('menuitem')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.getByRole('menuitem')).toBeHidden();
        await about.click();
        await expect(page).toHaveURL(locale === 'sr' ? /\/o-meni$/ : /\/about$/);
    });

    test(`${locale}: desktop catalog closes on outside click`, async ({ page, isMobile }) => {
        test.skip(isMobile, 'Desktop catalog only');
        await page.goto(home);
        const catalog = page.getByRole('button', { name: t.catalog, exact: true });
        await catalog.click();
        await expect(catalog).toHaveAttribute('aria-expanded', 'true');
        const panel = page.locator('[id^="headlessui-popover-panel-"]');
        await expect(panel).toBeVisible();
        await page.mouse.click(5, page.viewportSize()!.height - 5);
        await expect(catalog).toHaveAttribute('aria-expanded', 'false');
        await expect(panel).toBeHidden();
        await catalog.click();
        await expect(panel).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(panel).toBeHidden();
        await expect(catalog).toBeFocused();
    });

    test(`${locale}: cheapest modifiers are selected and sorted numerically`, async ({ page }) => {
        await page.goto(locale === 'sr' ? '/proizvod/test-modifiers' : '/product/test-modifiers');
        const size = page.getByRole('group', { name: 'Size' }).getByRole('button');
        const finish = page.getByRole('group', { name: 'Finish' }).getByRole('button');
        await expect(size).toHaveText([/^Small/, /^Large/]);
        await expect(finish).toHaveText([/^Standard/, /^Gloss/, /^Premium/]);
        await expect(size.first()).toHaveAttribute('aria-pressed', 'true');
        await expect(finish.first()).toHaveAttribute('aria-pressed', 'true');
        await expect(page.getByText('1.100 RSD', { exact: true })).toBeVisible();
        const add = addButton(page, locale);
        await add.click();
        await expect.poll(async () => (await readCart(page)).subTotal).toBe(1100);
        expect((await readCart(page)).order_lines[0].modifiers['20'].id).toBe(202);
        await finish.filter({ hasText: 'Gloss' }).click();
        await expect(finish.filter({ hasText: 'Gloss' })).toHaveAttribute('aria-pressed', 'true');
        await expect(finish.first()).toHaveAttribute('aria-pressed', 'false');
        await expect(page.getByText('1.120 RSD', { exact: true })).toBeVisible();
        await add.click();
        await expect.poll(async () => (await readCart(page)).subTotal).toBe(2220);
        expect((await readCart(page)).order_lines).toHaveLength(2);
        await page.reload();
        await expect(finish.first()).toHaveAttribute('aria-pressed', 'true');
        expect((await readCart(page)).order_lines[1].modifiers['20'].id).toBe(203);
    });

    test(`${locale}: catalog, search, navigation and responsive layout`, async ({ page, isMobile }) => {
        const errors: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        for (const path of [home, category, product, t.about]) {
            const response = await page.goto(path);
            expect(response?.status()).toBe(200);
            await expect(page.getByRole('navigation', { name: t.navigation })).toBeVisible();
            const image = page.locator('main img').first();
            await expect(image).toBeVisible();
            await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
            expect(await image.getAttribute('src')).toContain('/_next/image?url=');
            expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBeTruthy();
        }
        await page.goto(home);
        await expect(page.getByRole('link', { name: locale === 'sr' ? 'Test ukras' : 'Test accessory', exact: true }).first()).toBeVisible();
        await page.getByRole('button', { name: t.search, exact: true }).click();
        await page.getByRole('combobox').fill('Test');
        await expect(page.getByRole('option').first()).toBeVisible();
        await page.keyboard.press('Escape');
        await page.keyboard.press('Escape');
        await expect(page.getByRole('dialog')).toBeHidden();
        if (!isMobile) {
            await page.getByRole('button', { name: t.catalog, exact: true }).click();
            await expect(page.getByRole('link', { name: locale === 'sr' ? 'Test kategorija' : 'Test category', exact: true }).first()).toBeVisible();
            await page.keyboard.press('Escape');
        }
        if (isMobile) {
            await page.getByRole('button', { name: t.catalog, exact: true }).click();
            await expect(page.locator('[id^="headlessui-popover-panel-"]')).toBeVisible();
            await page.keyboard.press('Escape');
            const categoriesTitle = locale === 'sr' ? 'Kategorije' : 'Categories';
            await page.goto(category);
            await page.getByRole('button', { name: categoriesTitle }).click();
            const categoryDialog = page.getByRole('dialog');
            await expect(categoryDialog.getByRole('heading', { name: categoriesTitle, exact: true })).toBeVisible();
            await expect(categoryDialog.getByRole('link', { name: locale === 'sr' ? 'Test kategorija' : 'Test category', exact: true })).toBeVisible();
            await page.getByRole('button', { name: locale === 'sr' ? 'Zatvori kategorije' : 'Close categories' }).click();
            await expect(categoryDialog).toHaveCount(0);
        }
        expect(errors).toEqual([]);
    });

    for (const orderFails of [false, true]) {
        test(`${locale}: modifiers, cart persistence, quantities and mocked checkout (${orderFails ? 'error' : 'success'})`, async ({ page }) => {
            const errors: string[] = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.goto(product);
            await expect(page.getByRole('heading', { level: 1 })).toContainText(locale === 'sr' ? 'Test ukras' : 'Test accessory');
            await page.getByRole('button', { name: locale === 'sr' ? 'Sledeća slika' : 'Next image' }).click();
            await expect(page.getByText('2 / 2', { exact: true })).toBeVisible();
            const add = addButton(page, locale);
            await add.click();
            await expect(page.getByRole('status').filter({ hasText: `${t.added}: ${t.productName}` })).toBeAttached();
            await page.getByRole('group', { name: 'Size' }).getByRole('button', { name: /^Large/ }).click();
            await add.click();
            const cart = () => readCart(page);
            await expect.poll(async () => (await cart()).subTotal).toBe(2400);
            expect((await cart()).order_lines).toHaveLength(2);
            await page.reload();
            await page.getByRole('button', { name: t.cart }).click();
            const dialog = page.getByRole('dialog');
            await expect(dialog.getByRole('heading', { level: 2 }).first()).toBeVisible();
            const increase = dialog.getByRole('button', { name: t.increase }).first();
            await increase.click();
            await increase.click();
            await expect.poll(async () => (await cart()).subTotal).toBe(4600);
            await dialog.getByRole('button', { name: t.remove }).last().click();
            await expect.poll(async () => (await cart()).order_lines.length).toBe(1);
            await dialog.getByRole('link', { name: t.toCheckout }).click();
            await expect(page).toHaveURL(new RegExp(`${checkout}$`));
            await expect.poll(async () => (await cart()).shipping).toBeGreaterThan(0);
            await submitForm(page);
            await expect(page.getByText(locale === 'sr' ? 'Upišite ispravnu email adresu' : 'Enter a valid email address')).toBeVisible();
            await page.locator('[name="email_address"]').fill('test@example.invalid');
            await submitForm(page);
            await expect(page.locator('[name="first_name"]')).toBeVisible();
            await chooseDelivery(page);
            const values = { email_address: 'test@example.invalid', phone_number: '123456789', first_name: 'Test', last_name: 'Customer', address: 'Synthetic street 1', city: 'Test City', postal_code: '11000' };
            for (const [name, value] of Object.entries(values).filter(([name]) => name !== 'email_address')) await page.locator(`[name="${name}"]`).fill(value);
            if (orderFails) {
                await page.route('**/orders/create', route => route.fulfill({ status: 500, json: { message: 'Internal server details' } }));
            }
            const request = page.waitForRequest(r => r.url().endsWith('/orders/create') && r.method() === 'POST');
            await submitForm(page);
            const body = (await request).postDataJSON();
            expect(body.order_lines).toEqual([{ price: 1100, quantity: 3, product_id: 9001, modifier_ids: [101] }]);
            expect(body.price).toBe(3300);
            expect(body.checkout_id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
            await expect(page.getByRole('heading', { name: orderFails
                ? (locale === 'sr' ? 'Ooops! Greška u sistemu.' : 'Oops! A system error occurred.')
                : (locale === 'sr' ? 'Uspešna porudžbina!' : 'Successful order!') })).toBeVisible();
            if (orderFails) {
                await page.getByRole('button', { name: locale === 'sr' ? 'Nazad na porudžbinu' : 'Back to checkout' }).click();
                await expect(page.getByRole('dialog')).toHaveCount(0);
                await expect(page).toHaveURL(new RegExp(`${checkout}$`));
                await expect(page.locator('[name="first_name"]')).toHaveValue(values.first_name);
                expect((await cart()).order_lines).toHaveLength(1);
                await page.unroute('**/orders/create');
                const retry = page.waitForRequest(r => r.url().endsWith('/orders/create') && r.method() === 'POST');
                await submitForm(page);
                expect((await retry).postDataJSON()).toEqual(body);
                await expect(page.getByRole('heading', { name: locale === 'sr' ? 'Uspešna porudžbina!' : 'Successful order!' })).toBeVisible();
            }
            await expect(page.getByText(locale === 'sr' ? 'Broj porudžbine: K7M4X' : 'Order number: K7M4X')).toBeVisible();
            await expect.poll(async () => (await cart()).order_lines?.length).toBe(0); // Before the confirmation is closed
            await page.getByRole('button', { name: locale === 'sr' ? 'Nazad na početnu stranu' : 'Back to home page' }).click();
            await page.waitForURL(url => url.pathname === home);
            await expect.poll(async () => (await cart()).order_lines?.length).toBe(0);
            await page.reload();
            await expect.poll(async () => (await cart()).order_lines?.length).toBe(0);
            expect(errors).toEqual([]);
        });
    }
}

test('Serbia delivery and free shipping threshold', async ({ page, isMobile }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/product/test-product');
    const add = addButton(page, 'en');
    for (let i = 0; i < 5; i++) await add.click();
    await page.goto('/checkout');
    const cart = () => readCart(page);
    await expect.poll(async () => (await cart()).subTotal).toBe(5500);
    await expect.poll(async () => (await cart()).shipping).toBe(550);
    await page.locator('[name="email_address"]').fill('test@example.invalid');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await chooseDelivery(page);
    await expect(page.getByText('Country: Serbia')).toBeVisible();
    await expect(page.locator('[name="country_name"]')).toHaveCount(0);
    await page.goto('/product/test-product');
    await add.click();
    await page.goto('/checkout');
    await expect.poll(async () => (await cart()).subTotal).toBe(6600);
    await expect.poll(async () => (await cart()).shipping).toBe(0);
    await page.reload();
    await expect.poll(async () => (await cart()).shipping).toBe(0);
    if (isMobile) {
        const summary = page.getByRole('button', { name: /^Order summary \(6\)/ });
        await expect(summary).toContainText('6.600 RSD');
        await summary.click();
        await expect(page.locator('#summary-details')).toBeVisible();
        await expect(page.locator('#summary-details')).toContainText('Free');
        await summary.click();
        await expect(page.locator('#summary-details')).toBeHidden();
    }
    expect(errors).toEqual([]);
});

for (const locale of locales) {
    const t = texts[locale];
    const details = { email_address: 'Test@example.invalid', first_name: 'Petar', last_name: 'Petrović', country_name: 'Serbia', address: 'Nova 15', apartment: '3', city: 'Beograd', postal_code: '' };

    test(`${locale}: the details of an earlier order on this device are filled in and can be deleted`, async ({ page }) => {
        const requests: string[] = [];
        page.on('request', request => { if (request.method() === 'POST') requests.push(request.url()); });
        await saveCustomer(page, details);
        await page.goto(t.checkout);
        await expect(page.locator('#first_name')).toBeHidden();
        await page.locator('#email_address').fill('test@example.invalid');
        await page.locator('#email_address').press('Enter');
        await expect(page.locator('form').getByRole('status').first()).toContainText(locale === 'sr' ? 'Vi ste već naručivali' : 'You have ordered before');
        await expect(page.locator('#first_name')).toHaveValue('Petar');
        await chooseDelivery(page);
        await expect(page.locator('#city')).toHaveValue('Beograd');
        await expect(page.locator('#address')).toHaveValue('Nova 15');
        await expect(page.locator('#apartment')).toHaveValue('3');
        await expect(page.locator('#phone_number')).toHaveValue('');
        await expect(page.locator('#phone_number')).toHaveAccessibleDescription(/\+381/);
        await expect(page.getByText('+381', { exact: true })).toBeVisible();
        await submitForm(page);
        await expect(page.locator('#phone_number')).toHaveAttribute('aria-invalid', 'true');
        await expect(page.locator('#phone_number')).toBeFocused();
        await page.locator('#phone_number').fill('691111111');
        await submitForm(page);
        await expect(page.locator('#postal_code')).toHaveAttribute('aria-invalid', 'true');
        await expect(page.locator('#postal_code')).toHaveAccessibleDescription(locale === 'sr' ? 'Upišite poštanski broj, na primer 21000.' : 'Enter the postal code, for example 21000.');
        await expect(page.locator('#postal_code')).toBeFocused();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();

        // Another email on the same device gets nothing.
        const forget = page.getByRole('button', { name: locale === 'sr' ? 'Obriši sačuvane podatke' : 'Delete the saved details' });
        await page.locator('#email_address').fill('new@example.invalid');
        await expect(page.locator('#first_name')).toBeHidden();
        await submitForm(page);
        await expect(page.locator('#first_name')).toHaveValue('');
        await expect(page.locator('#address')).toHaveValue('');
        await expect(forget).toHaveCount(0);

        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await expect(page.locator('#first_name')).toHaveValue('Petar');
        await forget.click();
        await expect(forget).toHaveCount(0);
        await expect(page.locator('#phone_number')).toBeFocused();
        await expect(page.locator('#email_address')).toHaveValue('test@example.invalid');
        for (const name of ['first_name', 'last_name', 'address', 'apartment', 'city', 'postal_code']) await expect(page.locator(`#${name}`)).toHaveValue('');
        expect(await readCustomer(page)).toBeNull();
        expect(requests).toEqual([]); // the email is not sent anywhere before the order
    });

    test(`${locale}: only a sent order saves the details, without the phone number`, async ({ page }) => {
        let status = 500;
        await page.route('**/orders/create', route => route.fulfill({ status, json: {} }));
        const order = async (method: 'delivery' | 'pickup') => {
            await page.goto(t.simple);
            await addButton(page, locale).click();
            await page.goto(t.checkout);
            await page.locator('#email_address').fill('test@example.invalid');
            await submitForm(page);
            await page.locator('#phone_number').fill('691112222');
            await page.locator('#first_name').fill('Petar');
            await page.locator('#last_name').fill('Petrović');
            if (method === 'delivery') {
                await chooseDelivery(page);
                for (const [name, value] of [['address', 'Nova 15'], ['apartment', '3'], ['city', 'Beograd'], ['postal_code', '11000']]) await page.locator(`#${name}`).fill(value);
            } else await page.locator('form').getByRole('radio').nth(1).check();
            await submitForm(page);
            await expect(page.getByRole('dialog').getByRole('button')).toBeVisible();
        };
        await order('delivery');
        expect(await readCustomer(page)).toBeNull();
        status = 201;
        await order('pickup');
        const saved = { ...details, email_address: 'test@example.invalid', address: '', apartment: '', city: '', postal_code: '' };
        expect(await readCustomer(page)).toEqual(saved);
        await order('delivery');
        const delivered = { ...saved, address: 'Nova 15', apartment: '3', city: 'Beograd', postal_code: '11000' };
        expect(await readCustomer(page)).toEqual(delivered);
        await order('pickup'); // the address of the earlier delivery is kept
        expect(await readCustomer(page)).toEqual(delivered);
    });

    test(`${locale}: too many orders are explained and only a bot fills in the hidden field`, async ({ page }) => {
        const sent: { subject: string }[] = [];
        await page.route('**/orders/create', route => {
            sent.push(route.request().postDataJSON());
            return route.fulfill({ status: 429, json: {} });
        });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        for (const [name, value] of [['phone_number', '691112222'], ['first_name', 'Petar'], ['last_name', 'Petrović']]) await page.locator(`#${name}`).fill(value);
        await page.locator('form').getByRole('radio').nth(1).check();
        const trap = page.locator('input[name="subject"]');
        await expect(trap).not.toBeInViewport();
        await expect(page.getByRole('textbox', { name: 'Subject' })).toHaveCount(0); // hidden from screen readers too
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
        await submitForm(page);
        const dialog = page.getByRole('dialog');
        await expect(dialog).toContainText(locale === 'sr' ? 'Previše pokušaja' : 'Too many attempts');
        await dialog.getByRole('button').click();
        await expect(dialog).toHaveCount(0);
        await expect(page.locator('#first_name')).toHaveValue('Petar');
        expect((await readCart(page)).order_lines).toHaveLength(1);
        await trap.evaluate((input: HTMLInputElement) => { input.value = 'Cheap offers'; });
        await submitForm(page);
        await expect(dialog.getByRole('button')).toBeVisible();
        expect(sent.map(data => data.subject)).toEqual(['', 'Cheap offers']);
    });

    test(`${locale}: damaged or blocked storage does not stop an order`, async ({ page }) => {
        await page.addInitScript(() => {
            const { getItem, setItem } = Storage.prototype;
            Storage.prototype.getItem = function (key) { return key === 'customer' ? '{damaged' : getItem.call(this, key); };
            Storage.prototype.setItem = function (key, value) { if (key === 'customer') throw new DOMException('Blocked', 'QuotaExceededError'); setItem.call(this, key, value); };
        });
        await page.goto(t.simple);
        await addButton(page, locale).click();
        await page.goto(t.checkout);
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        for (const [name, value] of [['phone_number', '691112222'], ['first_name', 'Petar'], ['last_name', 'Petrović']]) await page.locator(`#${name}`).fill(value);
        await page.locator('form').getByRole('radio').nth(1).check();
        await submitForm(page);
        await expect(page.getByRole('dialog')).toContainText(locale === 'sr' ? 'dogovorimo vreme preuzimanja' : 'arrange the pickup time');
    });
}

for (const locale of locales) {
    const t = texts[locale];
    const { product, productName: name } = t;

    test(`${locale}: language switch and footer links`, async ({ page }) => {
        await page.goto(product);
        await page.getByRole('button', { name: t.language }).click();
        await page.getByRole('menuitem').click();
        await expect(page).toHaveURL(locale === 'sr' ? /\/home$/ : /:\d+\/$/);
        await expect(page.getByRole('button', { name: texts[locale === 'sr' ? 'en' : 'sr'].language })).toBeVisible();
        const links = page.getByRole('contentinfo').getByRole('link');
        await expect(links.filter({ hasText: 'Instagram' })).toHaveAttribute('href', /^https:\/\/www\.instagram\.com\//);
        await expect(links.filter({ hasText: 'Facebook' })).toHaveAttribute('href', /^https:\/\/www\.facebook\.com\//);
        const own = (await links.evaluateAll(items => items.map(item => (item as HTMLAnchorElement).href))).filter(href => href.startsWith('http://127.0.0.1'));
        expect(own.length).toBeGreaterThan(0);
        for (const href of own) {
            expect((await page.goto(href))?.status()).toBe(200);
        }
    });

    test(`${locale}: search opens a product and reports no matches`, async ({ page }) => {
        await page.goto(locale === 'sr' ? '/' : '/home');
        await page.getByRole('button', { name: t.search, exact: true }).click();
        await page.getByRole('combobox').fill('zzzz');
        await expect(page.getByText(locale === 'sr' ? 'Nema rezultata. Probajte drugu reč.' : 'No results. Try another word.')).toBeVisible();
        await page.getByRole('combobox').fill(name);
        await page.getByRole('option', { name }).click();
        await expect(page).toHaveURL(new RegExp(`${product}$`));
        await expect(page.getByRole('heading', { level: 1 })).toContainText(name);
    });

    test(`${locale}: repeated product increases quantity and removing it empties the cart`, async ({ page }) => {
        await page.goto(product);
        const add = addButton(page, locale);
        await add.click();
        await add.click();
        const cart = () => readCart(page);
        await expect.poll(async () => (await cart()).order_lines[0]?.quantity).toBe(2);
        expect((await cart()).order_lines).toHaveLength(1);
        expect((await cart()).subTotal).toBe(2200);
        await page.getByRole('button', { name: t.cart }).click();
        const dialog = page.getByRole('dialog');
        await dialog.getByRole('button', { name: t.remove }).click();
        await expect(dialog.getByText(t.emptyCart)).toBeVisible();
        await expect.poll(async () => (await cart()).subTotal).toBe(0);
    });
}

test('an order keeps its checkout ID through a failure and a reload, and the next one gets a new ID', async ({ page }) => {
    const sent: { checkout_id: string }[] = [];
    await page.route('**/orders/create', route => {
        sent.push(route.request().postDataJSON());
        return sent.length === 1 ? route.abort('connectionreset') : route.fulfill({ status: 200, json: { order_number: 'K7M4X' } });
    });
    const order = async () => {
        await page.goto('/checkout');
        await page.locator('#email_address').fill('test@example.invalid');
        await submitForm(page);
        await chooseDelivery(page);
        const values = { phone_number: '123456789', first_name: 'Test', last_name: 'Customer', address: 'Synthetic street 1', city: 'Test City', postal_code: '11000' };
        for (const [name, value] of Object.entries(values)) await page.locator(`#${name}`).fill(value);
        await submitForm(page);
    };
    const add = async () => {
        await page.goto('/product/test-simple');
        await addButton(page, 'en').click();
    };
    await add();
    await order();
    await expect(page.getByRole('heading', { name: 'Oops! A system error occurred.' })).toBeVisible();
    await order(); // The whole page is loaded again
    await expect(page.getByRole('heading', { name: 'Successful order!' })).toBeVisible();
    expect(sent[1]).toEqual(sent[0]);

    // The customer leaves without closing the confirmation and later orders the same again.
    await page.goto('/home');
    expect((await readCart(page)).order_lines).toHaveLength(0);
    await add();
    await order();
    await expect(page.getByRole('heading', { name: 'Successful order!' })).toBeVisible();
    expect(sent[2].checkout_id).not.toBe(sent[0].checkout_id);
});

test('an order that takes longer than the default API timeout still succeeds', async ({ page }) => {
    await page.goto('/product/test-product');
    await addButton(page, 'en').click();
    await page.goto('/checkout');
    await page.locator('#email_address').fill('test@example.invalid');
    await submitForm(page);
    await chooseDelivery(page);
    const values = { phone_number: '123456789', first_name: 'Test', last_name: 'Customer', address: 'Synthetic street 1', city: 'Test City', postal_code: '11000' };
    for (const [name, value] of Object.entries(values)) await page.locator(`#${name}`).fill(value);
    await page.route('**/orders/create', async route => {
        await new Promise(resolve => setTimeout(resolve, 11000));
        await route.fulfill({ status: 201, json: [] });
    });
    await submitForm(page);
    await expect(page.getByRole('heading', { name: 'Successful order!' })).toBeVisible({ timeout: 20000 });
});

test('unknown products and categories show the 404 page', async ({ page }) => {
    for (const path of ['/proizvod/missing', '/product/missing', '/kategorije/missing', '/categories/missing']) {
        await page.goto(path);
        await expect(page.getByText('This page could not be found.')).toBeVisible();
    }
});
