import AxiosInstance from '@/app/api/AxiosInstance';
import { linkMarks } from '@/app/helpers/link';

// The link that brought the visitor, kept in the browser so that a later order still belongs to it. Serbian law (Zakon o elektronskim
// komunikacijama, article 160) allows this only after the visitor agrees: nothing is written here before the answer.
export type Answer = 'yes' | 'no';
type Marks = Record<string, string>;
type Saved = { answer: Answer, until: number, marks?: Marks };

const KEY = 'link';
const DAYS: Record<Answer, number> = { yes: 30, no: 365 }; // The question and the terms of use promise this
const TAG = /^[a-z0-9-]{1,60}$/; // How the admin writes the tags

const read = (): Saved | null => {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (!saved || saved.until > Date.now()) return saved;
        localStorage.removeItem(KEY);
    } catch {
        // Storage is blocked or its content is damaged: the same as no answer
    }
    return null;
};

const save = (answer: Answer, marks?: Marks) => {
    try {
        localStorage.setItem(KEY, JSON.stringify({ answer, until: Date.now() + DAYS[answer] * 86400000, marks }));
    } catch {
        // Nothing is remembered then, and the question comes again
    }
};

// The steps after the visit belong to the last link with a tag. A link without one, like the one on the profile, does not replace it.
export const currentLink = (): Marks => {
    const marks = linkMarks();

    return marks.utm_campaign ? marks : read()?.marks ?? marks;
};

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

export const answer = (value: Answer) => {
    save(value, value === 'yes' ? tagged ?? read()?.marks : undefined); // A no also deletes the link that was remembered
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
    const answered = savedAnswer(); // Again, because it can change during the request
    if (answered === 'yes') save('yes', marks);
    if (!answered) ask();
};
