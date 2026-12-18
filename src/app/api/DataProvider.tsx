import AxoisInstance from "@/app/api/AxiosInstance";
import {Locale} from '@/app/interfaces/locale';
import {buildMainNavigationObject} from "@/app/Lang/LangHelper";
import AxiosInstance from "@/app/api/AxiosInstance";
import { isAxiosError } from "axios";
import { notFound } from "next/navigation";
import { cache } from "react";

// Without a limit the API returns only 5 categories. cache() shares one request between the menu and the page.
const getCategories = cache(async (locale: Locale) => {
    const { data } = await AxiosInstance.get('categories?limit=100', { headers: { Locale: locale } });

    return data.map((category: any) => ({
        ...category,
        href: (locale === 'en' ? '/categories/' : '/kategorije/') + category.slug
    }));
});

// Show the 404 page when the API does not know the slug; other errors stay errors.
const getOr404 = async (url: string, locale: Locale) => {
    try {
        return await AxiosInstance.get(url, { headers: { Locale: locale } });
    } catch (e) {
        if (isAxiosError(e) && e.response?.status === 404) notFound();
        throw e;
    }
};

export const getDataForLayout = async (locale: Locale) => {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

    const productHref = locale === 'en' ? 'product' : 'proizvod';

    try {
        const categories = await getCategories(locale);

        const productsRes = await AxoisInstance.get('products?limit=4', {
            headers: {
                Locale: locale
            }
        });
        const products = productsRes.data;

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

    const productsRes = await getOr404('products/get-by-category-slug/' + params.slug, locale);

    const products = productsRes.data.map((product: any) => ({
        ...product,
        href: '/' + productHref + '/' + product.slug
    }));

    return {categories, products};
}

export async function getDataForProductPage(params: any, locale: Locale) {
    const productRes = await getOr404('products/find-by-slug/' + params.slug, locale);
    const product = productRes.data

    return {product}
}
