import {LangContent} from "@/app/Lang/LangContent";
import {Locale} from "@/app/interfaces/locale";
import {returnTerms, termsOfUse} from "@/app/static/siteContent";

export const getFooterNavigationData = (locale: Locale) => {
    return LangContent[locale].footerNavigation;
}

export const buildMainNavigationObject = (locale: Locale, categories: any[]) => {
    const { mainNavigation } = LangContent[locale];

    return {
        ...mainNavigation,
        categories: [{ ...mainNavigation.categories[0], featured: categories }]
    };
}

export const getQuantity = (locale: Locale) => {
    return LangContent[locale].quantity;
}

export const getClose = (locale: Locale) => {
    return LangContent[locale].close;
}

export const getRemove = (locale: Locale) => {
    return LangContent[locale].remove;
}

export const getOrderSummary = (locale: Locale) => {
    return LangContent[locale].orderSummary;
}

export const getCheckoutPageLink = (locale: Locale) => {
    return LangContent[locale].checkoutPageLink;
}

export const getShipping = (locale: Locale) => {
    return LangContent[locale].shipping;
}

export const getAddToCartString = (locale: Locale) => {
    return LangContent[locale]?.addToCard;
}

export const shopByCategoryString = (locale: Locale) => {
    return LangContent[locale].shopByCategory;
}

export const getOrderErrorTitle = (locale: Locale) => {
    return LangContent[locale].orderErrorTitle;
};

export const getOrderErrorDescription = (locale: Locale) => {
    return LangContent[locale].orderErrorDescription;
}

export const getOrderErrorButton = (locale: Locale) => {
    return LangContent[locale].orderErrorButton;
};

export const getConfirmationTitle = (locale: Locale) => {
    return LangContent[locale].confirmationTitle;
}

export const getConfirmationDescription = (locale: Locale) => {
    return LangContent[locale].confirmationDescription;
}

export const getConfirmationPageButton = (locale: Locale) => {
    return LangContent[locale].confirmationPageButton;
}

export const getAbout = (locale: Locale) => {
    return LangContent[locale].about;
}

export const getCategoriesAnchor = (locale: Locale) => {
    return LangContent[locale].categoriesAnchor;
}

export const getTexts = (locale: Locale) => {
    return LangContent[locale];
}

export const getHomeLink = (locale: Locale) => {
    return locale === 'en' ? '/home' : '/';
}

export const getProductCount = (locale: Locale, count: number) => {
    if (locale === 'en') return `${count} ${count === 1 ? 'product' : 'products'}`;

    return `${count} ${count % 10 === 1 && count % 100 !== 11 ? 'proizvod' : 'proizvoda'}`;
}

export const getReturnTerms = (locale: Locale) => {
    return returnTerms[locale] || LangContent[locale].returnsPossible;
}

// Empty while the terms are not written: no links then, and the page itself is a 404.
export const getTermsLink = (locale: Locale) => {
    return termsOfUse[locale].trim() ? LangContent[locale].termsLink : '';
}
