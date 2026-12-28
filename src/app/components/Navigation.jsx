'use client';

import { useContext } from 'react';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import CatalogMenu from '@/app/components/CatalogMenu';
import LangDropdown from '@/app/components/LangDropdown';
import SearchComponent from '@/app/components/SearchComponent';
import ShoppingCartComponent from '@/app/components/ShoppingCartComponent';
import { CartContext } from '@/app/context/CartContext';
import { getAbout, getHomeLink, getTexts } from '@/app/Lang/LangHelper';

// Narrow phones get tighter spacing, so that everything stays in one row from 320px up.
const item = 'flex min-h-11 min-w-10 items-center justify-center gap-1.5 whitespace-nowrap px-1 text-small font-medium hover:bg-blush min-[360px]:min-w-11 min-[360px]:px-1.5 lg:px-3';

const Navigation = ({ navigation, locale }) => {
    const { openCart, getItemCount } = useContext(CartContext);
    const texts = getTexts(locale).header;

    return (
        <header className="relative z-30 border-b border-line bg-white">
            <div className="mx-auto flex max-w-site items-center justify-between gap-0.5 py-2 pl-2 pr-1.5 min-[360px]:pl-3.5 min-[360px]:pr-2.5 lg:gap-6 lg:px-6 lg:py-2.5">
                <a href={getHomeLink(locale)} aria-label={texts.logo} className="block flex-none">
                    <img src="/icon.jpg" alt="" width="60" height="60" className="h-10 w-10 min-[360px]:h-12 min-[360px]:w-12 lg:h-15 lg:w-15" />
                </a>
                <nav aria-label={texts.navigation} className="flex lg:gap-1">
                    {navigation.categories.map(category => category.featured.length > 0 && (
                        <CatalogMenu key={category.name} name={category.name} categories={category.featured} buttonClassName={item} />
                    ))}
                    <a href={locale === 'en' ? '/about' : '/o-meni'} className={item}>{getAbout(locale)}</a>
                </nav>
                <div className="flex items-center lg:gap-1">
                    <SearchComponent locale={locale} buttonClassName={item} />
                    <LangDropdown locale={locale} buttonClassName={item} />
                    <button type="button" onClick={() => openCart('header')} aria-label={`${texts.cart}: ${getItemCount()}`} className={item}>
                        <ShoppingBagIcon className="h-5 w-5 flex-none stroke-2" aria-hidden="true" />
                        <span className="hidden lg:inline">{getTexts(locale).cart.title}</span>
                        <span className="-ml-1 inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-full bg-ink px-1.5 text-[0.8125rem] font-semibold text-white lg:ml-0">
                            {getItemCount()}
                        </span>
                    </button>
                </div>
            </div>
            <ShoppingCartComponent locale={locale} hasCategories={navigation.categories[0].featured.length > 0} />
        </header>
    );
};

export default Navigation;
