import AxiosInstance from '@/app/api/AxiosInstance';
import { linkMarks } from '@/app/helpers/link';
import { uuid } from '@/app/helpers/uuid';

// The answer of a visitor who was asked whether the shop may follow the visits. After a yes the browser keeps a random ID and the link
// that brought the visitor. Serbian law (Zakon o elektronskim komunikacijama, article 160) allows this only after the visitor agrees:
// nothing is written here before the answer.
export type Answer = 'yes' | 'no';
type Marks = Record<string, string>;
type Saved = {
    answer: Answer,
    until: number,
    visitor?: string,
    marks?: Marks,
    marksUntil?: number,
    withdrawn?: string // The ID whose history the API still has to delete
};

const KEY = 'link';
const DAY = 86400000;
const ANSWER_DAYS = 365; // The question and the terms of use promise these numbers
const LINK_DAYS = 30;
const TAG = /^[a-z0-9-]{1,60}$/; // How the admin writes the tags

const read = (): Saved | null => {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
        // A yes without an ID was given to an older question, which asked only about the link. It is asked again.
        if (!saved || (saved.until > Date.now() && (saved.answer === 'no' || saved.visitor))) return saved;
        localStorage.removeItem(KEY);
    } catch {
        // Storage is blocked or its content is damaged: the same as no answer
    }
    return null;
};

const write = (saved: Saved) => {
    try {
        localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {
        // Nothing is remembered then, and the question comes again
    }
};

const withLink = (marks?: Marks) => marks && { marks, marksUntil: Date.now() + LINK_DAYS * DAY };

// The steps after the visit belong to the last link with a tag. A link without one, like the one on the profile, does not replace it.
export const currentLink = (): Marks => {
    const marks = linkMarks();
    const saved = marks.utm_campaign ? null : read();

    return saved?.marks && (saved.marksUntil ?? 0) > Date.now() ? saved.marks : marks;
};

export const currentVisitor = () => read()?.visitor;

let asking = false;
let tagged: Marks | undefined; // The link of this page, once the API confirms its tag
const listeners = new Set<() => void>();
const changed = () => listeners.forEach(listener => listener());

export const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
};
export const isAsking = () => asking;
export const savedAnswer = () => read()?.answer ?? null;

export const ask = () => {
    asking = true;
    changed();
};

// The history must be deleted also when the connection fails at that moment, so the ID stays until the API confirms.
export const finishWithdrawal = async () => {
    const id = read()?.withdrawn;
    if (!id) return;
    try {
        // As plain text it needs no permission request first; keepalive lets it finish when the page is left.
        const response = await fetch(`${AxiosInstance.defaults.baseURL}/visitors/forget`, { method: 'POST', body: id, credentials: 'omit', keepalive: true });
        const saved = read();
        if (response.ok && saved?.withdrawn === id) write({ ...saved, withdrawn: undefined });
    } catch {
        // Tried again on the next page
    }
};

export const answer = (value: Answer) => {
    const before = read();
    const until = Date.now() + ANSWER_DAYS * DAY;
    if (value === 'no') {
        write({ answer: value, until, withdrawn: before?.visitor ?? before?.withdrawn });
        void finishWithdrawal();
    } else {
        write({ ...(before?.visitor ? before : { answer: value, until, visitor: uuid(), withdrawn: before?.withdrawn }), ...withLink(tagged) });
    }
    asking = false;
    changed();
};

const isTag = async (name = '') => {
    if (!TAG.test(name)) return false;
    try {
        const response = await fetch(`${AxiosInstance.defaults.baseURL}/link-tags/${name}`, { credentials: 'omit' });
        return (await response.json())?.valid === true;
    } catch {
        return false;
    }
};

// Asks only a visitor whose link has a tag from the admin. Who agreed before is not asked again: the new link replaces the old one.
export const checkLink = async () => {
    const marks = linkMarks();
    if (savedAnswer() === 'no' || !await isTag(marks.utm_campaign)) return;
    tagged = marks;
    const saved = read(); // Again, because it can change during the request
    if (saved?.answer === 'yes') write({ ...saved, ...withLink(marks) });
    if (!saved) ask();
};
