'use client';

import { useEffect } from 'react';
import { countVisit } from '@/app/helpers/count';

const VisitCounter = () => {
    useEffect(() => {
        countVisit();
        const choice = new URLSearchParams(window.location.search).get('brojanje'); // Only the owner gets such a link
        if (choice === 'ne') window.alert('Posete iz ovog pregledača se više ne broje.');
        if (choice === 'da') window.alert('Posete iz ovog pregledača se ponovo broje.');
    }, []);

    return null;
};

export default VisitCounter;
