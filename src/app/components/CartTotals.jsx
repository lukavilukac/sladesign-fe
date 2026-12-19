import { useContext } from 'react';
import { CartContext } from '@/app/context/CartContext';
import { formatPrice } from '@/app/helpers/formatPrice';
import { getShipping, getTexts } from '@/app/Lang/LangHelper';

const CartTotals = ({ locale, countryName }) => {
    const { cart, isPickup, getShippingPrice } = useContext(CartContext);
    const texts = getTexts(locale).cart;
    const shipping = getShippingPrice(countryName);

    return (
        <dl className="flex flex-col gap-2.5 leading-snug">
            <div className="flex justify-between gap-4">
                <dt className="text-muted">{texts.products}</dt>
                <dd className="font-medium">{formatPrice(cart.subTotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
                <dt className="text-muted">{isPickup ? texts.pickup : getShipping(locale)}</dt>
                <dd className="font-medium">{isPickup ? texts.freePickup : shipping === 0 ? texts.freeShipping : formatPrice(shipping)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-blush-deep pt-3">
                <dt className="text-lg font-semibold">{texts.total}</dt>
                <dd aria-live="polite" className="text-xl font-semibold">{formatPrice(cart.subTotal + shipping)}</dd>
            </div>
        </dl>
    );
};

export default CartTotals;
