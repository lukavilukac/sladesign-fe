import { Inter } from 'next/font/google';

// latin-ext holds č, ć, š, ž and đ.
const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' });

export const fontVariables = inter.variable;
