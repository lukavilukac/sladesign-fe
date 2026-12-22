import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#332A2D', hover: '#54464A' }, // text, primary buttons
        muted: '#6B5A5E', // secondary text
        lead: '#5A4A4E', // text on the powder background
        line: '#EADFDD', // dividers
        field: '#94827F', // input and stepper borders
        powder: '#FAEAEB', // home page hero
        blush: { DEFAULT: '#F6E8E6', deep: '#EBD2CF' }, // pale surfaces, image placeholder
        accent: '#A8465A', // underline of text buttons
        disabled: { DEFAULT: '#EFE8E6', line: '#CFC3C1', icon: '#B9ACA9' },
        success: { DEFAULT: '#2F6B4F', soft: '#EDF5F0' },
        danger: { DEFAULT: '#B3261E', soft: '#FCEFEE' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'], // headings and product names
      },
      fontSize: {
        fine: ['0.875rem', '1.45'],
        small: ['0.9375rem', '1.5'],
        action: ['1.0625rem', '1.2'],
        'card-sm': ['1.125rem', '1.25'],
        card: ['1.3125rem', '1.25'],
        section: ['1.625rem', '1.3'],
        'heading-sm': ['1.75rem', '1.2'],
        heading: ['2.25rem', '1.2'],
        'title-sm': ['2.1875rem', '1.2'],
        'product-sm': ['1.8125rem', '1.25'],
        product: ['2.5rem', '1.2'],
        title: ['2.875rem', '1.15'],
        'hero-sm': ['2.625rem', '1.1'],
        hero: ['4.125rem', '1.08'],
      },
      borderWidth: { 1.5: '1.5px' },
      textDecorationThickness: { 1.5: '1.5px' },
      textUnderlineOffset: { 6: '6px' },
      maxWidth: { site: '79rem' },
      spacing: { 4.5: '1.125rem', 5.5: '1.375rem', 13: '3.25rem', 15: '3.75rem', 18: '4.5rem', 55: '13.75rem' },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
export default config
