'use client';

import { useContext, useRef, useState } from 'react';
import AxiosInstance from '@/app/api/AxiosInstance';
import Button from '@/app/components/Button';
import SizeDialog from '@/app/components/SizeDialog';
import { CartContext } from '@/app/context/CartContext';
import { toCartProduct } from '@/app/helpers/cartProduct';
import { count } from '@/app/helpers/count';
import { useAdded } from '@/app/helpers/useAdded';
import { getAddToCartString, getTexts } from '@/app/Lang/LangHelper';

// Product lists come without sizes, so the whole product is loaded after the click.
const AddToCartButton = ({ product, locale }) => {
    const { add } = useContext(CartContext);
    const texts = getTexts(locale);
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    const [fullProduct, setFullProduct] = useState(null);
    const [choosing, setChoosing] = useState(false);
    const [added, showAdded] = useAdded();
    const inFlight = useRef(false);

    const addToCart = (cartProduct) => {
        add(cartProduct);
        count('add_to_cart', { product_id: cartProduct.id, detail: 'card' });
        setChoosing(false);
        showAdded();
    };

    const handleClick = async () => {
        if (inFlight.current) return;
        inFlight.current = true;
        setFailed(false);
        setLoading(true);
        try {
            const data = fullProduct
                ?? (await AxiosInstance.get(`products/find-by-slug/${product.slug}`, { headers: { Locale: locale } })).data;
            setFullProduct(data);
            if (data.modifier_groups?.length > 0) {
                setChoosing(true);
            } else {
                addToCart(toCartProduct(data));
            }
        } catch {
            setFailed(true);
        } finally {
            inFlight.current = false;
            setLoading(false);
        }
    };

    const label = added ? texts.addedToCart : loading ? texts.loading : getAddToCartString(locale);

    return <>
        <Button aria-label={`${label}: ${product.name}`} busy={loading} done={added} onClick={handleClick} className="w-full">
            {label}
        </Button>
        <span role="status" className="sr-only">{added ? `${texts.addedToCart}: ${product.name}` : ''}</span>
        {failed && <p role="alert" className="-mt-1 text-fine text-danger">{texts.addToCartError}</p>}
        {fullProduct?.modifier_groups?.length > 0 && (
            <SizeDialog product={fullProduct} locale={locale} open={choosing} onClose={() => setChoosing(false)} onAdd={addToCart} />
        )}
    </>;
};

export default AddToCartButton;
