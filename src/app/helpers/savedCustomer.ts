// The details of the last order from this device, so that the next checkout can be filled in. They stay in the browser; the phone number is never kept.
const KEY = 'customer';
const ADDRESS = ['address', 'apartment', 'city', 'postal_code'] as const;
const FIELDS = ['email_address', 'first_name', 'last_name', 'country_name', ...ADDRESS] as const;

export type SavedCustomer = Record<typeof FIELDS[number], string>;

const sameEmail = (first: string, second: string) => first.trim().toLowerCase() === second.trim().toLowerCase();

export const readCustomer = (email: string): SavedCustomer | null => {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
        return saved && sameEmail(saved.email_address, email) ? saved : null;
    } catch {
        return null; // Storage is blocked or its content is damaged: the customer types the details in
    }
};

// A pickup has no address, so the one from an earlier delivery is kept.
export const saveCustomer = (values: SavedCustomer, isPickup: boolean) => {
    const earlier = isPickup ? readCustomer(values.email_address) : null;
    const customer = Object.fromEntries(FIELDS.map(name => [name, values[name] ?? '']));
    if (isPickup) ADDRESS.forEach(name => { customer[name] = earlier?.[name] ?? ''; });
    try {
        localStorage.setItem(KEY, JSON.stringify(customer));
    } catch {
        // The order is already sent, so a browser that does not allow storage must not make it look failed
    }
};

export const forgetCustomer = () => {
    try {
        localStorage.removeItem(KEY);
    } catch {
        // Nothing is stored when storage is blocked
    }
};
