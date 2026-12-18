'use client'

import { useContext, useState } from 'react';
import { ArrowUturnLeftIcon, BanknotesIcon, TruckIcon } from '@heroicons/react/24/outline';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import Button from '@/app/components/Button';
import Modifiers from '@/app/components/Modifiers';
import ProductGallery from '@/app/components/ProductGallery';
import { CartContext } from '@/app/context/CartContext';
import { toCartProduct, withModifier } from '@/app/helpers/cartProduct';
import { formatPrice } from '@/app/helpers/formatPrice';
import { useAdded } from '@/app/helpers/useAdded';
import { getAddToCartString, getReturnTerms, getTexts } from '@/app/Lang/LangHelper';

const Product = ({ product, locale }) => {
    const { add, openCart } = useContext(CartContext);
    const texts = getTexts(locale);
    const [selection, setSelection] = useState(() => toCartProduct(product));
    const [added, showAdded] = useAdded();
    const [canOpenCart, setCanOpenCart] = useState(false);

    const addToCart = () => {
        add(selection);
        showAdded();
        setCanOpenCart(true);
    };

    const facts = [
        { icon: TruckIcon, text: texts.productFacts.delivery },
        { icon: BanknotesIcon, text: texts.productFacts.payment },
        { icon: ArrowUturnLeftIcon, text: getReturnTerms(locale) }
    ];

    return (
        <main className="mx-auto flex max-w-site flex-col gap-6 pb-10 lg:px-6 lg:pb-18 lg:pt-7">
            <Breadcrumbs locale={locale} current={product.name} className="hidden lg:block" />
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,10fr)_minmax(0,9fr)] lg:gap-14">
                <ProductGallery product={product} locale={locale} />

                <div className="flex min-w-0 flex-col gap-4.5 px-4 lg:gap-6 lg:px-0">
                    <div className="flex flex-col gap-1.5 lg:gap-2.5">
                        <h1 className="break-words font-display text-product-sm font-medium lg:text-product">{product.name}</h1>
                        <p aria-live="polite" className="text-xl font-medium lg:text-2xl">{formatPrice(selection.totalPrice)}</p>
                    </div>

                    <Modifiers
                        product={selection}
                        onModifierChange={(groupId, modifier) => setSelection(current => withModifier(current, groupId, modifier))}
                    />

                    {/* On a small phone the buttons stay at the bottom of the screen until their place scrolls into view */}
                    <div className="sticky bottom-0 z-10 -mx-4 flex flex-col gap-2.5 bg-white px-4 py-2 lg:static lg:mx-0 lg:p-0">
                        <Button size="lg" done={added} onClick={addToCart} className="w-full">
                            {added ? texts.addedToCart : getAddToCartString(locale)}
                        </Button>
                        <span role="status" className="sr-only">{added ? `${texts.addedToCart}: ${product.name}` : ''}</span>
                        {canOpenCart && <Button variant="secondary" size="lg" onClick={openCart} className="w-full">{texts.goToCart}</Button>}
                    </div>

                    <ul role="list" className="flex flex-col gap-3 border-t border-line pt-5 text-small">
                        {facts.map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-start gap-3">
                                <Icon className="h-[1.375rem] w-[1.375rem] flex-none" aria-hidden="true" />
                                <span>{text}</span>
                            </li>
                        ))}
                    </ul>

                    {product.description && (
                        <section className="flex flex-col gap-2.5 border-t border-line pt-5">
                            <h2 className="font-display text-2xl font-medium">{texts.descriptionTitle}</h2>
                            <p className="whitespace-pre-line break-words leading-relaxed text-muted">{product.description}</p>
                        </section>
                    )}
                </div>
            </div>
        </main>
    );
};

export default Product;
