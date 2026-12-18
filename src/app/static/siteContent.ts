import { Locale } from '@/app/interfaces/locale';

type Localized = Record<Locale, string>;

// Texts that only the shop owner can provide. While a value is empty (or a claim is not confirmed)
// the site shows nothing in its place: no placeholder and no link to an empty page.

// Footer
export const contact = {
    email: '',
    phone: ''
};

// Benefits on the home and category pages, and the product page. Until it is filled in,
// the site shows only what it already said before: that returns are possible.
export const returnTerms: Localized = {
    sr: '',
    en: ''
};

// Pages /uslovi-koriscenja and /terms, with links in the footer and at checkout.
// Should also explain how the email check at checkout works. An empty line starts a new paragraph.
export const termsOfUse: Localized = {
    sr: '',
    en: ''
};

// Claims from the previous site. Set to true once they are confirmed, and they appear among the benefits again.
export const confirmedClaims = {
    longWarranty: false,
    naturalMaterials: false
};
