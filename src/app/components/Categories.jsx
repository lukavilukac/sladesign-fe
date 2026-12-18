'use client'

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import Button from '@/app/components/Button';
import ProductGrid from '@/app/components/ProductGrid';
import { getProductCount, getTexts } from '@/app/Lang/LangHelper';

const CategoryList = ({ categories }) => (
    <ul role="list" className="flex flex-col gap-1">
        {categories.map(category => (
            <li key={category.id}>
                <a
                    href={category.href}
                    aria-current={category.isActive ? 'page' : undefined}
                    className={`flex min-h-11 items-center justify-between gap-2 px-3.5 py-2 leading-snug hover:bg-blush ${category.isActive ? 'bg-blush font-semibold' : 'font-medium'}`}
                >
                    <span className="min-w-0 break-words">{category.name}</span>
                    {category.isActive && <CheckIcon className="h-4 w-4 flex-none stroke-2" aria-hidden="true" />}
                </a>
            </li>
        ))}
    </ul>
);

const Categories = ({ categories, products, productHref, locale }) => {
    const params = useParams();
    const texts = getTexts(locale);
    const category = categories.find(item => item.isActive);
    const name = category?.name ?? params.slug;
    const [listOpen, setListOpen] = useState(false);

    return (
        <main className="mx-auto flex max-w-site flex-col gap-5 px-4 pb-12 pt-5 lg:gap-7 lg:px-6 lg:pb-18 lg:pt-7">
            <div className="flex flex-col gap-1.5 lg:gap-2.5">
                <Breadcrumbs locale={locale} current={name} />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h1 className="min-w-0 break-words font-display text-title-sm font-medium lg:text-title">{name}</h1>
                    <p className="hidden text-muted lg:block">{getProductCount(locale, products.length)}</p>
                </div>
                {category?.description && <p className="max-w-2xl whitespace-pre-line leading-normal text-muted">{category.description}</p>}
            </div>

            <div className="flex items-center justify-between gap-3 lg:hidden">
                <p className="text-small text-muted">{getProductCount(locale, products.length)}</p>
                <Button variant="secondary" onClick={() => setListOpen(true)}>{texts.categoriesTitle}</Button>
            </div>

            <Dialog open={listOpen} onClose={setListOpen} className="relative z-50 lg:hidden">
                <DialogBackdrop transition className="fixed inset-0 bg-ink/60 transition-opacity duration-200 data-[closed]:opacity-0" />
                <div className="fixed inset-0 flex justify-end">
                    <DialogPanel transition className="flex h-full w-full max-w-xs flex-col bg-white transition duration-200 data-[closed]:translate-x-full">
                        <div className="flex items-center justify-between gap-4 border-b border-line py-2.5 pl-4 pr-2">
                            <DialogTitle className="font-display text-heading-sm font-medium">{texts.categoriesTitle}</DialogTitle>
                            <button type="button" aria-label={texts.closeCategories} onClick={() => setListOpen(false)} className="flex h-11 w-11 items-center justify-center hover:bg-blush">
                                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>
                        <nav aria-label={texts.categoriesTitle} className="min-h-0 flex-auto overflow-y-auto p-2">
                            <CategoryList categories={categories} />
                        </nav>
                    </DialogPanel>
                </div>
            </Dialog>

            <div className="lg:flex lg:items-start lg:gap-10">
                <nav aria-label={texts.categoriesTitle} className="hidden w-55 flex-none lg:sticky lg:top-4 lg:block lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto">
                    <CategoryList categories={categories} />
                </nav>
                {products.length > 0
                    ? <ProductGrid products={products} productHref={productHref} locale={locale} headingLevel="h2" className="flex-auto lg:grid-cols-3 lg:gap-y-11" />
                    : <p className="text-muted">{texts.emptyCategory}</p>}
            </div>
        </main>
    );
};

export default Categories;
