import '@/app/globals.css';
import type { ReactNode } from 'react';
import Footer from '@/app/components/Footer';
import LinkConsent from '@/app/components/LinkConsent';
import Navigation from '@/app/components/Navigation';
import VisitCounter from '@/app/components/VisitCounter';
import CartProvider from '@/app/context/CartContext';
import { getNavigationData } from '@/app/api/DataProvider';
import { fontVariables } from '@/app/fonts';
import { Locale } from '@/app/interfaces/locale';
import { getFooterNavigationData } from '@/app/Lang/LangHelper';

// The whole page frame. Each language has its own root layout, so <html lang> is right in both.
const ShopDocument = async ({ locale, children }: { locale: Locale, children: ReactNode }) => {
    const { navigation } = await getNavigationData(locale);

    return (
        <html lang={locale === 'sr' ? 'sr-Latn' : 'en'} className={fontVariables}>
            <body>
                <VisitCounter />
                <LinkConsent locale={locale} />
                <CartProvider>
                    <Navigation navigation={navigation} locale={locale} />
                    {children}
                    <Footer navigation={getFooterNavigationData(locale)} locale={locale} />
                </CartProvider>
            </body>
        </html>
    );
};

export default ShopDocument;
