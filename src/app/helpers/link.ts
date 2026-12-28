const MARKS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

const marksIn = (address: string): Record<string, string> => {
    const { searchParams } = new URL(address);

    return Object.fromEntries(MARKS.flatMap(name => searchParams.get(name) ? [[name, searchParams.get(name) as string]] : []));
};

// The marks of the link that brought the visitor, for example the name of an Instagram Story.
export const linkMarks = () => {
    const marks = marksIn(window.location.href);
    // A link that was followed before the page was ready went without them, but the previous address still has them.
    const fromShop = document.referrer.startsWith(`${window.location.origin}/`);

    return Object.keys(marks).length === 0 && fromShop ? marksIn(document.referrer) : marks;
};

// The marks go from page to page in the address, so that nothing has to be stored on the visitor's device.
export const keepMarks = (href: string) => {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return href;
    Object.entries(linkMarks()).forEach(([name, value]) => url.searchParams.set(name, value));

    return url.href;
};
