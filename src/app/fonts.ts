import { Bodoni_Moda, Inter } from 'next/font/google';

// latin-ext holds č, ć, š, ž and đ.
const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' });
const bodoni = Bodoni_Moda({
    subsets: ['latin', 'latin-ext'],
    axes: ['opsz'],
    variable: '--font-bodoni',
    display: 'swap'
});

export const fontVariables = `${inter.variable} ${bodoni.variable}`;
