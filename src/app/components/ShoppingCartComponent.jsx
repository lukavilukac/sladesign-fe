import { useContext } from 'react';
import { usePathname } from 'next/navigation';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { CheckIcon, MinusIcon, PlusIcon, ShoppingBagIcon, TruckIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Button from '@/app/components/Button';
import CartTotals from '@/app/components/CartTotals';
import ShopImage from '@/app/components/ShopImage';
import { CartContext, FREE_SHIPPING_FROM } from '@/app/context/CartContext';
import { formatPrice } from '@/app/helpers/formatPrice';
import { getCheckoutPageLink, getHomeLink, getProductCount, getQuantity, getRemove, getTexts } from '@/app/Lang/LangHelper';

const MAX_QUANTITY = 8;
const stepButton = 'flex h-11 w-11 items-center justify-center hover:bg-blush disabled:bg-white disabled:text-disabled-icon';

const CartLine = ({ product, locale, texts }) => {
    const { updateQuantity, remove, getOrderLinePrice } = useContext(CartContext);
    const quantity = Number(product.quantity);
    const href = `${locale === 'en' ? '/product/' : '/proizvod/'}${product.slug}`;

    return (
        <li className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-x-3.5 gap-y-1 border-b border-line py-5 sm:grid-cols-[6rem_minmax(0,1fr)_auto_6.5rem] sm:items-center sm:gap-x-5">
            <a href={href} tabIndex={-1} aria-hidden="true" className="relative row-span-3 block aspect-square w-full overflow-hidden bg-blush sm:row-span-1">
                <ShopImage image={product.product_image} sizes="96px" />
            </a>
            <div className="flex min-w-0 flex-col gap-1">
                <h3 className="break-words font-display text-card-sm font-medium">
                    <a href={href} className="underline-offset-4 hover:underline">{product.name}</a>
                </h3>
                {product.modifiers && Object.values(product.modifiers).map(modifier => (
                    <p key={modifier.id} className="text-small text-muted">{modifier.value} {modifier.description}</p>
                ))}
            </div>
            <p className="whitespace-nowrap text-action font-semibold sm:order-last sm:text-right">{formatPrice(getOrderLinePrice(product))}</p>
            <div className="flex items-center gap-2 pt-2 sm:pt-0">
                <div role="group" aria-label={`${getQuantity(locale)}: ${product.name}`} className="inline-flex items-center border-1.5 border-field bg-white">
                    <button type="button" aria-label={`${texts.decrease}: ${product.name}`} disabled={quantity <= 1} onClick={() => updateQuantity(quantity - 1, product)} className={stepButton}>
                        <MinusIcon className="h-4 w-4 stroke-2" aria-hidden="true" />
                    </button>
                    <span aria-live="polite" className="min-w-7 text-center font-semibold">{quantity}</span>
                    <button type="button" aria-label={`${texts.increase}: ${product.name}`} disabled={quantity >= MAX_QUANTITY} onClick={() => updateQuantity(quantity + 1, product)} className={stepButton}>
                        <PlusIcon className="h-4 w-4 stroke-2" aria-hidden="true" />
                    </button>
                </div>
                <Button variant="text" aria-label={`${getRemove(locale)}: ${product.name}`} onClick={() => remove(product)}>{getRemove(locale)}</Button>
            </div>
        </li>
    );
};

const FreeShippingProgress = ({ subTotal, texts }) => {
    const left = FREE_SHIPPING_FROM - subTotal;

    return (
        <div className="flex flex-col gap-2.5 text-small">
            {left > 0 ? (
                <p className="flex items-center gap-2.5">
                    <TruckIcon className="h-5 w-5 flex-none" aria-hidden="true" />
                    <span>{texts.untilFreeShipping[0]} <strong className="font-semibold">{formatPrice(left)}</strong> {texts.untilFreeShipping[1]}</span>
                </p>
            ) : (
                <p className="flex items-center gap-2.5 font-semibold text-success">
                    <CheckIcon className="h-5 w-5 flex-none stroke-2" aria-hidden="true" />
                    <span>{texts.shippingIsFree}</span>
                </p>
            )}
            <div
                role="progressbar"
                aria-label={texts.freeShippingProgress}
                aria-valuemin={0}
                aria-valuemax={FREE_SHIPPING_FROM}
                aria-valuenow={Math.min(subTotal, FREE_SHIPPING_FROM)}
                className="h-2 overflow-hidden bg-blush-deep"
            >
                <div className="h-full bg-ink" style={{ width: `${Math.min(100, subTotal / FREE_SHIPPING_FROM * 100)}%` }} />
            </div>
            <p className="text-fine text-muted">{texts.pickupOffer}</p>
        </div>
    );
};

const ShoppingCartComponent = ({ locale, hasCategories }) => {
    const { cart, isCartOpen, isPickup, closeCart, getItemCount } = useContext(CartContext);
    const texts = getTexts(locale).cart;
    const checkoutHref = '/' + getCheckoutPageLink(locale);
    const onCheckoutPage = usePathname() === checkoutHref;
    const empty = cart.order_lines.length === 0;

    const handleCheckoutClick = (event) => {
        if (!onCheckoutPage) return;
        // The order page already shows the changed cart; loading it again would clear the form.
        event.preventDefault();
        closeCart();
    };

    return (
        <Dialog open={isCartOpen} onClose={closeCart} className="relative z-50">
            <DialogBackdrop transition className="fixed inset-0 bg-ink/60 transition-opacity duration-200 data-[closed]:opacity-0" />
            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-stretch justify-center sm:items-start sm:px-6 sm:py-12">
                    <DialogPanel transition className="flex w-full max-w-3xl flex-col bg-white transition duration-200 data-[closed]:opacity-0">
                        <div className="flex items-center justify-between gap-4 border-b border-line py-2.5 pl-4 pr-2 sm:border-0 sm:pb-3 sm:pl-8 sm:pr-5 sm:pt-5">
                            <DialogTitle className="font-display text-heading-sm font-medium sm:text-[2rem]">
                                {texts.title}
                                {!empty && <span className="ml-2 font-sans text-small font-normal text-muted">{getProductCount(locale, getItemCount())}</span>}
                            </DialogTitle>
                            <button type="button" aria-label={texts.close} onClick={closeCart} className="flex h-11 w-11 flex-none items-center justify-center hover:bg-blush">
                                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>

                        {empty ? (
                            <div className="flex flex-auto flex-col items-center justify-center gap-2.5 px-4 pb-18 pt-14 text-center">
                                <ShoppingBagIcon className="h-10 w-10 text-field" aria-hidden="true" />
                                <p className="mt-1.5 text-xl font-semibold">{texts.emptyTitle}</p>
                                <p className="mb-3 text-muted">{texts.emptyText}</p>
                                {hasCategories
                                    ? <Button size="md" href={getHomeLink(locale)}>{getTexts(locale).browseCategories}</Button>
                                    : <Button size="md" onClick={closeCart}>{texts.continueShopping}</Button>}
                            </div>
                        ) : <>
                            <ul role="list" aria-label={texts.items} className="px-4 sm:px-8">
                                {cart.order_lines.map(product => (
                                    <CartLine key={`${product.id}-${JSON.stringify(product.modifiers)}`} product={product} locale={locale} texts={texts} />
                                ))}
                            </ul>
                            <div className="mb-5 mt-auto flex flex-col gap-5 bg-blush px-4 py-5 sm:mx-8 sm:mt-6 sm:p-6">
                                {!isPickup && <FreeShippingProgress subTotal={cart.subTotal} texts={texts} />}
                                <CartTotals locale={locale} />
                            </div>
                            <div className="flex flex-col gap-2.5 px-4 pb-6 sm:flex-row-reverse sm:justify-between sm:px-8 sm:pb-8">
                                <Button size="md" href={checkoutHref} onClick={handleCheckoutClick}>{texts.checkout}</Button>
                                {onCheckoutPage
                                    ? <Button size="md" variant="secondary" href={getHomeLink(locale)}>{texts.continueShopping}</Button>
                                    : <Button size="md" variant="secondary" onClick={closeCart}>{texts.continueShopping}</Button>}
                            </div>
                        </>}
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default ShoppingCartComponent;
