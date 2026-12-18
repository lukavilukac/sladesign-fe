'use client';

import {useContext, useState} from 'react';
import CatalogMenu from "@/app/components/CatalogMenu";
import {
    ShoppingBagIcon
} from "@heroicons/react/24/outline";
import LangDropdown from "@/app/components/LangDropdown";
import SearchComponent from "@/app/components/SearchComponent";
import ShoppingCartComponent from "@/app/components/ShoppingCartComponent";
import {CartContext} from "@/app/context/CartContext";
import {getAbout} from "@/app/Lang/LangHelper";

const Navigation = ({navigation, locale}) => {

    const [cartOpen, setCartOpen] = useState(false);
    const state = useContext(CartContext);

    const handleShoppingBagIconClick = () => {
        if (state.cart.order_lines.length > 0) {
            setCartOpen(true);
        }
    }

    return <>
        <header className="relative">
            <nav aria-label="Top">
                {/* navigation */}
                <div className="bg-white">
                    <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                        <div className="grid h-16 grid-cols-6 items-center justify-items-center lg:flex lg:justify-between">
                            {/* Logo */}
                            <div className="flex items-center lg:flex-1">
                                <a href={locale === 'en' ? '/home' : '/'}>
                                    <span className="sr-only">Sla Design</span>
                                    <img
                                        className="h-8 w-auto"
                                        src="/icon.jpg"
                                        alt="icon"
                                    />
                                </a>
                            </div>

                            <div className="contents lg:flex lg:h-full">
                                {/* Flyout menus */}
                                <div className="contents lg:flex lg:h-full lg:justify-center lg:space-x-8">
                                        {navigation.categories.map(category => category.featured.length > 0 && (
                                            <CatalogMenu
                                                key={category.name}
                                                name={category.name}
                                                categories={category.featured}
                                                buttonClassName="flex min-h-11 items-center gap-1 whitespace-nowrap text-xs font-medium sm:text-sm"
                                            />
                                        ))}

                                        <a
                                            href={locale === 'en' ? '/about' : '/o-meni'}
                                            className="flex min-h-11 items-center whitespace-nowrap text-xs font-medium text-gray-700 hover:text-gray-800 sm:text-sm"
                                        >
                                            {getAbout(locale)}
                                        </a>

                                    </div>
                            </div>

                            <div className="contents lg:flex lg:flex-1 lg:items-center lg:justify-end">
                                <span className="flex min-h-11 items-center justify-center text-sm font-medium text-gray-400 hover:text-gray-500 [&>button]:flex [&>button]:h-11 [&>button]:w-11 [&>button]:items-center [&>button]:justify-center">
                                    <SearchComponent locale={locale}/>
                                </span>

                                <div className="contents lg:flex lg:items-center lg:ml-8">

                                    <LangDropdown locale={locale} />

                                    {/* Cart */}
                                    <div className="flow-root lg:ml-8">
                                        <button
                                            type="button"
                                            onClick={handleShoppingBagIconClick}
                                            className="group flex min-h-11 items-center justify-center lg:-m-2 lg:p-2"
                                        >
                                            <ShoppingBagIcon
                                                className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                                                aria-hidden="true"
                                            />
                                            <span className="ml-1 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                                                    {state.cart.order_lines.length}
                                                </span>
                                            <span className="sr-only">
                                                    items in cart, view bag
                                                </span>
                                        </button>
                                    </div>

                                    <ShoppingCartComponent locale={locale} open={cartOpen} setOpen={setCartOpen}></ShoppingCartComponent>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    </>
}

export default Navigation;
