import { useContext, useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import Button from '@/app/components/Button';
import CartTotals from '@/app/components/CartTotals';
import ShopImage from '@/app/components/ShopImage';
import { CartContext } from '@/app/context/CartContext';
import { formatPrice } from '@/app/helpers/formatPrice';
import { getOrderSummary, getQuantity, getTexts } from '@/app/Lang/LangHelper';

const SummaryLines = ({ locale }) => {
    const { cart, getOrderLinePrice } = useContext(CartContext);

    return (
        <ul role="list" className="flex flex-col gap-4">
            {cart.order_lines.map(product => (
                <li key={`${product.id}-${JSON.stringify(product.modifiers)}`} className="flex items-start gap-3.5 text-small">
                    <span className="relative block h-16 w-16 flex-none overflow-hidden bg-blush-deep lg:h-18 lg:w-18">
                        <ShopImage image={product.product_image} sizes="72px" />
                    </span>
                    <div className="min-w-0 flex-auto">
                        <h3 className="break-words font-medium">{product.name}</h3>
                        {product.modifiers && Object.values(product.modifiers).map(modifier => (
                            <p key={modifier.id} className="text-fine text-muted">{modifier.value} {modifier.description}</p>
                        ))}
                        <p className="text-fine text-muted">{getQuantity(locale)}: {product.quantity}</p>
                    </div>
                    <p className="whitespace-nowrap font-semibold">{formatPrice(getOrderLinePrice(product))}</p>
                </li>
            ))}
        </ul>
    );
};

// Phone: a bar under the header that opens the list.
export const SummaryBar = ({ locale, countryName }) => {
    const { cart, openCart, getItemCount, getShippingPrice } = useContext(CartContext);
    const [open, setOpen] = useState(false);

    return (
        <section aria-label={getOrderSummary(locale)} className="border-b border-line bg-blush px-4 lg:hidden">
            <button
                type="button"
                aria-expanded={open}
                aria-controls="summary-details"
                onClick={() => setOpen(!open)}
                className="flex min-h-14 w-full items-center gap-2 py-2 text-left text-small font-semibold"
            >
                <span>{getOrderSummary(locale)} ({getItemCount()})</span>
                <ChevronDownIcon className={`h-4 w-4 flex-none stroke-2 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                <span className="ml-auto whitespace-nowrap text-action">{formatPrice(cart.subTotal + getShippingPrice(countryName))}</span>
            </button>
            <div id="summary-details" hidden={!open} className="pb-4 pt-2">
                <SummaryLines locale={locale} />
                <div className="mb-4 mt-5 border-t border-blush-deep pt-4"><CartTotals locale={locale} countryName={countryName} /></div>
                <Button variant="secondary" className="w-full" onClick={() => openCart('checkout')}>{getTexts(locale).checkoutPage.editCart}</Button>
            </div>
        </section>
    );
};

export const SummaryPanel = ({ locale, countryName }) => {
    const { openCart } = useContext(CartContext);

    return (
        <aside aria-labelledby="summary-heading" className="hidden w-[25rem] flex-none flex-col gap-5 bg-blush p-7 lg:flex xl:w-[31.75rem]">
            <div className="flex flex-wrap items-center justify-between gap-x-4">
                <h2 id="summary-heading" className="font-display text-section font-medium">{getOrderSummary(locale)}</h2>
                <Button variant="text" className="-mr-2" onClick={() => openCart('checkout')}>{getTexts(locale).checkoutPage.editCart}</Button>
            </div>
            <SummaryLines locale={locale} />
            <div className="border-t border-blush-deep pt-5"><CartTotals locale={locale} countryName={countryName} /></div>
        </aside>
    );
};
