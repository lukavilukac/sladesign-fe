import AxiosInstance from '@/app/api/AxiosInstance';

// Anonymous totals for the owner of the shop. Nothing that could recognize a visitor is stored on the device or sent.
type Details = {
    visit: Record<string, string>,
    view_product: { product_id: number },
    add_to_cart: { product_id: number, detail: 'card' | 'product' },
    view_cart: { detail: 'header' | 'product' | 'checkout' },
    begin_checkout: Record<string, never>,
    checkout_error: { detail: 'network' | 'server' | 'too_many' | 'unavailable' | 'invalid' }
};

const OFF = 'do_not_count'; // Set only on the owner's own devices, by the link in the admin

const isCounted = () => {
    if (navigator.webdriver) return false; // An automated browser: a bot or our own tests
    const choice = new URLSearchParams(window.location.search).get('brojanje');
    if (choice === 'ne') localStorage.setItem(OFF, '1');
    if (choice === 'da') localStorage.removeItem(OFF);

    return localStorage.getItem(OFF) === null && !choice;
};

export const count = <Event extends keyof Details>(event: Event, details: Details[Event]) => {
    try {
        if (!isCounted()) return;
        // As plain text it needs no permission request first; keepalive lets it finish when the page is left.
        fetch(`${AxiosInstance.defaults.baseURL}/stats`, {
            method: 'POST',
            body: JSON.stringify({ event, ...details }),
            credentials: 'omit',
            keepalive: true
        }).catch(() => {});
    } catch {
        // Counting must never disturb shopping
    }
};

// A reload or a return with the back button is not a new view.
export const isNewView = () => {
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];

    return !navigation || navigation.type === 'navigate';
};

const referringHost = () => {
    try {
        return new URL(document.referrer).hostname;
    } catch {
        return '';
    }
};

// A visit is an arrival from outside, not every opened page.
export const countVisit = () => {
    const referrer = referringHost();
    if (!isNewView() || referrer === window.location.hostname) return;
    const params = new URLSearchParams(window.location.search);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(name => [name, params.get(name) ?? '']);

    count('visit', { ...Object.fromEntries(utm), referrer });
};
