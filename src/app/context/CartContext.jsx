'use client';

import {createContext, useEffect, useRef, useState} from 'react';
import {countries} from "@/app/static/countries";
import { count } from '@/app/helpers/count';
import { uuid } from '@/app/helpers/uuid';

export const FREE_SHIPPING_FROM = 6000;

const initState = {
    cart: null,
    isCartOpen: false,
    openCart: (_place) => {},
    closeCart: () => {},
    add: (_product) => {},
    remove: (_product) => {},
    updateQuantity: (_quantity, _productId) => {},
    clear: () => {},
    getCheckoutId: () => '',
    recalculateShippingPrice: (_countryName) => {},
    getShippingPrice: (_countryName) => 0,
    getItemCount: () => 0,
    getOrderLinePrice: (_orderLine) => 0
}

const emptyCart = { order_lines: [], subTotal: 0 };

export const CartContext = createContext(initState)

const isSameLine = (a, b) => a.id === b.id && JSON.stringify(a.modifiers) === JSON.stringify(b.modifiers);

const CartProvider = ({ children }) => {

    const [cart, setCart] = useState(initState.cart);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [deliveryMethod, setDeliveryMethod] = useState(null); // 'delivery' or 'pickup', only once the customer chooses it at checkout
    const isPickup = deliveryMethod === 'pickup';
    // Adding from a card waits for the API, so every change starts from the latest cart, not from the one at click time.
    const latestCart = useRef(cart);

    const setCartAndUpdateLS = (cart) => {
        latestCart.current = cart;
        setCart(cart);
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    const setOrderLines = (orderLines) => {
        setCartAndUpdateLS({
            ...latestCart.current,
            order_lines: orderLines,
            subTotal: recalculateTotal(orderLines)
        });
    }

    useEffect(() => {
        const cartFromLs = localStorage.getItem('cart');
        setCartAndUpdateLS(cartFromLs ? JSON.parse(cartFromLs) : emptyCart)
    }, []);

    const add = (newOrderLine) => {
        const orderLines = latestCart.current.order_lines;

        setOrderLines(orderLines.some(orderLine => isSameLine(orderLine, newOrderLine))
            ? orderLines.map(orderLine => isSameLine(orderLine, newOrderLine)
                ? { ...orderLine, quantity: Number(orderLine.quantity) + 1 }
                : orderLine)
            : [...orderLines, { ...newOrderLine, quantity: 1 }]);
    }

    const getOrderLinePrice = (orderLine) => {
        let modifiersTotalPrice = 0;

        if (orderLine.modifiers) {
            Object.values(orderLine.modifiers).forEach((modifier) => {
                modifiersTotalPrice += parseFloat(modifier.price);
            });
        }

        return orderLine.quantity * (parseFloat(orderLine.price) + modifiersTotalPrice);
    }

    const remove = (product) => {
        setOrderLines(latestCart.current.order_lines.filter(orderLine => !isSameLine(orderLine, product)));
    }

    const updateQuantity = (quantity, product) => {
        setOrderLines(latestCart.current.order_lines.map(orderLine => (
            isSameLine(orderLine, product) ? { ...orderLine, quantity } : orderLine
        )));
    }

    const recalculateTotal = (orderLines) => orderLines.reduce((sum, orderLine) => sum + getOrderLinePrice(orderLine), 0);

    // Carts saved by the previous version may hold quantities as text.
    const getItemCount = () => (cart?.order_lines ?? []).reduce((sum, orderLine) => sum + Number(orderLine.quantity), 0);

    const getDeliveryPrice = (countryName = 'Serbia') => {
        const country = countries.find(country => country.name === countryName);

        return country.name === 'Serbia' && latestCart.current.subTotal >= FREE_SHIPPING_FROM ? 0 : country.shipping_price;
    }

    const getShippingPrice = (countryName) => isPickup ? 0 : getDeliveryPrice(countryName);

    const recalculateShippingPrice = (countryName) => {
        setCartAndUpdateLS({
            ...latestCart.current,
            shipping: getShippingPrice(countryName)
        });
    }

    const clear = () => setCartAndUpdateLS(emptyCart);

    // Stays with the cart until the order succeeds, also after a reload, so that the API recognizes an order that is sent again.
    const getCheckoutId = () => {
        if (!latestCart.current.checkout_id) setCartAndUpdateLS({ ...latestCart.current, checkout_id: uuid() });

        return latestCart.current.checkout_id;
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                isCartOpen,
                deliveryMethod,
                setDeliveryMethod,
                isPickup,
                openCart: (place) => { // The place is missing when the shop opens the cart by itself
                    setIsCartOpen(true);
                    if (place) count('view_cart', { detail: place });
                },
                closeCart: () => setIsCartOpen(false),
                add,
                remove,
                updateQuantity,
                clear,
                getCheckoutId,
                recalculateShippingPrice,
                getDeliveryPrice,
                getShippingPrice,
                getItemCount,
                getOrderLinePrice
                }}
        >
            {cart ? children : null}
        </CartContext.Provider>
    )
}
export default CartProvider
