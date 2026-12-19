import type { ReactNode } from 'react';
import ShopDocument from '@/app/components/ShopDocument';

export const metadata = {
    title: {
        default: 'Sla Design Shop',
        template: '%s | Sla Design Shop'
    },
    description: 'Otkrijte izvrsne ručno izrađene modne detalje za žene i devojčice na Sladesignshopu. istražite našu odabranu kolekciju jedinstvenih dodataka, pažljivo kreiranih da unaprede vaš stil. Kupujte sada ručno izrađene modne detalje koji dodaju dodir individualnosti svakom odevnom komadu.',
    openGraph: {
        images: 'https://test.sladesignshop.com/opengraph-image.jpg'
    }
};

// Pages built ahead of time refresh once a minute, so catalog changes in the admin need no new deployment.
export const revalidate = 60;

export default function Layout({ children }: { children: ReactNode }) {
    return <ShopDocument locale="sr">{children}</ShopDocument>;
}
