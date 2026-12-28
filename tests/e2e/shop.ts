import { readFileSync } from 'node:fs';
import { test as base, expect, type Page } from '@playwright/test';
import { apiResponse } from '../fixtures/catalog.mjs';

// Blocks all external traffic. API reads and order writes are synthetic.
export const test = base.extend({
    page: async ({ page }, use) => {
        await page.route('**/*', async route => {
            const url = new URL(route.request().url());
            if (url.hostname === '127.0.0.1' || url.hostname === 'localhost') return route.continue();
            if (['app.sladesignshop.com', 'admin.sladesignshop.com'].includes(url.hostname) && url.pathname.startsWith('/api/')) {
                if (route.request().method() !== 'GET') return route.fulfill({ status: 200, json: { order_number: 'K7M4X' } });
                return route.fulfill({ json: apiResponse(url.pathname, route.request().headers().locale) });
            }
            return route.abort();
        });
        await use(page);
    }
});

export { expect };

// Sends the email or the whole order form. Firefox still adjusts the page for a few frames after a jump to the button. A click sent in that moment
// is pressed on the button and released next to it, which no person is fast enough to do.
export const submitForm = async (page: Page) => {
    const submit = page.locator('form button[type="submit"]');
    await submit.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await submit.click();
};

// Nothing is chosen for the customer. The address, the note, the total and the order button appear after this choice.
export const chooseDelivery = (page: Page) => page.locator('form').getByRole('radio', { name: /^(Dostava na adresu|Delivery to your address)/ }).check();

export const locales = ['sr', 'en'] as const;

export const texts = {
    sr: {
        home: '/', product: '/proizvod/test-product', simple: '/proizvod/test-simple', category: '/kategorije/test-category', checkout: '/porudzbina', about: '/o-meni',
        add: 'Dodaj u korpu', added: 'Dodato u korpu', cart: /^Korpa, proizvoda: \d+$/, catalog: 'Katalog', search: 'Pretraga', language: /^Izaberite jezik/,
        remove: /^Izbaci/, increase: /^Povećaj količinu/, toCheckout: 'Nastavi na poručivanje', emptyCart: 'Vaša korpa je prazna',
        productName: 'Test ukras', simpleName: 'Obican ukras', categoryName: 'Test kategorija',
        categories: 'Kupujte po kategorijama', featured: 'Izdvajamo iz ponude', navigation: 'Glavna navigacija', footer: 'Podnožje'
    },
    en: {
        home: '/home', product: '/product/test-product', simple: '/product/test-simple', category: '/categories/test-category', checkout: '/checkout', about: '/about',
        add: 'Add to cart', added: 'Added to cart', cart: /^Cart, items: \d+$/, catalog: 'Catalog', search: 'Search', language: /^Choose language/,
        remove: /^Remove/, increase: /^Increase quantity/, toCheckout: 'Continue to checkout', emptyCart: 'Your cart is empty',
        productName: 'Test accessory', simpleName: 'Simple accessory', categoryName: 'Test category',
        categories: 'Shop by category', featured: 'Featured products', navigation: 'Main navigation', footer: 'Footer'
    }
};

// The details that an earlier order has left in this browser. A reload does not bring them back after the test deletes them.
export const saveCustomer = async (page: Page, customer: Record<string, string>) => {
    await page.goto('/o-meni');
    await page.evaluate(value => localStorage.setItem('customer', value), JSON.stringify({ email_address: 'test@example.invalid', country_name: 'Serbia', ...customer }));
};

export const readCustomer = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('customer') || 'null'));

export const readCart = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('cart') || '{}'));

// For about two seconds after a click the button says that the product was added; it still works then.
export const addButton = (page: Page, locale: 'sr' | 'en') => page.getByRole('button', {
    name: new RegExp(`^(${texts[locale].add}|${texts[locale].added})$`)
});

// Pages made at build time are cached for a minute. The preview cookie makes the server build them again for this browser.
export const skipPageCache = async (page: Page) => {
    const { preview } = JSON.parse(readFileSync('.next-e2e/prerender-manifest.json', 'utf8'));
    await page.context().addCookies([{ name: '__prerender_bypass', value: preview.previewModeId, url: 'http://127.0.0.1:3100' }]);
};
