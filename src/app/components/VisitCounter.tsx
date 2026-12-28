'use client';

import { useEffect } from 'react';
import { countVisit } from '@/app/helpers/count';
import { keepMarks, linkMarks } from '@/app/helpers/link';

// Before the link is followed, also into a new tab. Links to a place on the same page must stay as they are, or the page would load again.
const keepMarksInLink = (event: Event) => {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]:not([href^="#"])');
    if (link) link.href = keepMarks(link.href);
};

const VisitCounter = () => {
    useEffect(() => {
        countVisit();
        const choice = new URLSearchParams(window.location.search).get('brojanje'); // Only the owner gets such a link
        if (choice === 'ne') window.alert('Posete iz ovog pregledača se više ne broje.');
        if (choice === 'da') window.alert('Posete iz ovog pregledača se ponovo broje.');

        if (Object.keys(linkMarks()).length === 0) return;
        const events = ['pointerdown', 'click']; // The keyboard only clicks
        events.forEach(name => document.addEventListener(name, keepMarksInLink, true));
        return () => events.forEach(name => document.removeEventListener(name, keepMarksInLink, true));
    }, []);

    return null;
};

export default VisitCounter;
