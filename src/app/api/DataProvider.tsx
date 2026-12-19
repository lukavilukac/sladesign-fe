import {Locale} from '@/app/interfaces/locale';
import {buildMainNavigationObject} from "@/app/Lang/LangHelper";
import AxiosInstance from "@/app/api/AxiosInstance";
import { isAxiosError } from "axios";
import { notFound } from "next/navigation";
import { sharedAnswers } from "@/app/helpers/sharedAnswers";

const isUnknown = (e: unknown) => isAxiosError(e) && e.response?.status === 404;

// The API limits the requests from one address, and this server reads the catalog for all visitors.
const shared = sharedAnswers(Number(process.env.CATALOG_CACHE_SECONDS ?? 60), isUnknown);

const read = (url: string, locale: Locale) => shared<any>(`${locale} ${url}`, async () => {
    try {
        return (await AxiosInstance.get(url, { headers: { Locale: locale } })).data;
    } catch (e) {
        if (isUnknown(e)) throw e;
        throw new Error(`${url}: ${(e as Error).message}`); // Next.js cannot pass a whole Axios error to the error page
    }
});

// Without a limit the API returns only 5 categories.
const getCategories = async (locale: Locale) => (await read('categories?limit=100', locale)).map((category: any) => ({
    ...category,
    href: (locale === 'en' ? '/categories/' : '/kategorije/') + category.slug
}));

// Show the 404 page when the API does not know the slug; other errors stay errors.
const getOr404 = async (url: string, locale: Locale) => {
    try {
        return await read(url, locale);
    } catch (e) {
        if (isUnknown(e)) notFound();
        throw e;
    }
};

export const getDataForLayout = async (locale: Locale) => {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

    const productHref = locale === 'en' ? 'product' : 'proizvod';

    try {
        const categories = await getCategories(locale);

        const products = await read('products?limit=4', locale);

        return {categories, productHref, products};
    } catch (e) {
        console.warn('getDataForLayout: falling back due to API error', e);
        return {categories: [], productHref, products: []};
    }
};

export const getNavigationData = async (locale: Locale) => {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
    try {
        const navigation = buildMainNavigationObject(locale, await getCategories(locale));
        return {navigation};
    } catch (e) {
        console.warn('getNavigationData: falling back due to API error', e);
        const navigation = buildMainNavigationObject(locale, []);
        return {navigation};
    }
};


export async function getDataForCategoriesPage(params: any, locale: Locale) {

    const productHref = locale === 'en' ? 'product' : 'proizvod';

    const categories = (await getCategories(locale)).map((category: any) => ({
        ...category,
        isActive: category.slug === params.slug
    }));

    const products = await getOr404('products/get-by-category-slug/' + params.slug, locale);

    return {categories, products, productHref};
}

export async function getDataForProductPage(params: any, locale: Locale) {
    const product = await getOr404('products/find-by-slug/' + params.slug, locale);

    return {product}
}
