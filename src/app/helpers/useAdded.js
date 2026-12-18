import { useEffect, useRef, useState } from 'react';

// True for a moment after showAdded(), while a button says that the product is in the cart.
export function useAdded(duration = 2200) {
    const [added, setAdded] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const showAdded = () => {
        clearTimeout(timer.current);
        setAdded(true);
        timer.current = setTimeout(() => setAdded(false), duration);
    };

    return [added, showAdded];
}
