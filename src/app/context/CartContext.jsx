'use client';

import {createContext, useEffect, useRef, useState} from 'react';
import {countries} from "@/app/static/countries";

export const FREE_SHIPPING_FROM = 6000;

const initState = {
    cart: null,
    isCartOpen: false,
    openCart: () => {},
    closeCart: () => {},
    add: (_product) => {},
    remove: (_product) => {},
    updateQuantity: (_quantity, _productId) => {},
    destroy: () => {},
    recalculateShippingPrice: (_countryName) => {},
    getShippingPrice: (_countryName) => 0,
    getItemCount: () => 0,
    getOrderLinePrice: (_orderLine) => 0
}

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
        setCartAndUpdateLS(cartFromLs ? JSON.parse(cartFromLs) : {
            order_lines: [],
            subTotal: 0
        })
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

    const destroy = () => {
        latestCart.current = initState.cart;
        setCart(initState.cart);
        localStorage.setItem('cart', '');
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                isCartOpen,
                deliveryMethod,
                setDeliveryMethod,
                isPickup,
                openCart: () => setIsCartOpen(true),
                closeCart: () => setIsCartOpen(false),
                add,
                remove,
                updateQuantity,
                destroy,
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
