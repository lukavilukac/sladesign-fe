import AxiosInstance from '@/app/api/AxiosInstance';
import { linkMarks } from '@/app/helpers/link';
import { currentLink, currentVisitor, type Answer } from '@/app/helpers/rememberedLink';

// Totals for the owner of the shop. Only from a visitor who agreed to it (see rememberedLink.ts) they are sent with a random ID.
type Details = {
    visit: { referrer: string },
    view_product: { product_id: number },
    add_to_cart: { product_id: number, detail: 'card' | 'product' },
    view_cart: { detail: 'header' | 'product' | 'checkout' },
    begin_checkout: Record<string, never>,
    checkout_error: { detail: 'network' | 'server' | 'too_many' | 'unavailable' | 'invalid' },
    link_consent: { detail: Answer, product_id?: number }
};

const OFF = 'do_not_count'; // Set only on the owner's own devices, by the link in the admin

const isCounted = () => {
    if (navigator.webdriver) return false; // An automated browser: a bot or our own tests
    const choice = new URLSearchParams(window.location.search).get('brojanje');
    if (choice === 'ne') localStorage.setItem(OFF, '1');
    if (choice === 'da') localStorage.removeItem(OFF);

    return localStorage.getItem(OFF) === null && !choice;
};

let openProduct: number | undefined; // Only of this page

export const count = <Event extends keyof Details>(event: Event, details: Details[Event]) => {
    try {
        if ('product_id' in details && event === 'view_product') openProduct = details.product_id;
        if (!isCounted()) return;
        // A visit is counted for the link it came from, the later steps also for a remembered one.
        const marks = event === 'visit' ? linkMarks() : currentLink();
        // As plain text it needs no permission request first; keepalive lets it finish when the page is left.
        fetch(`${AxiosInstance.defaults.baseURL}/stats`, {
            method: 'POST',
            body: JSON.stringify({ event, ...details, ...marks, visitor: currentVisitor() }),
            credentials: 'omit',
            keepalive: true
        }).catch(() => {});
    } catch {
        // Counting must never disturb shopping
    }
};

// The first step in the history of a visitor who agrees is the page where it happens.
export const countAnswer = (detail: Answer) => count('link_consent', detail === 'yes' ? { detail, product_id: openProduct } : { detail });

// Sent with an order: the link for its totals, and the ID of a visitor who agreed to it. Without the link the API does not count the order.
export const countedOrder = () => {
    try {
        return isCounted() ? { link: currentLink(), visitor: currentVisitor() } : {};
    } catch {
        return {};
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

    count('visit', { referrer });
};
