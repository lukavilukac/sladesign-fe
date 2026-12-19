import type { ReactNode } from 'react';
import ShopDocument from '@/app/components/ShopDocument';

export const metadata = {
    title: {
        default: 'Sla Design Shop',
        template: '%s | Sla Design Shop'
    },
    description: 'Discover exquisite handcrafted fashion details for women and girls at Sladesignshop. Explore our curated collection of unique accessories, meticulously created to elevate your style. Shop now for handmade fashion accents that add a touch of individuality to every outfit.',
    openGraph: {
        images: 'https://test.sladesignshop.com/opengraph-image.jpg'
    }
};

// Pages built ahead of time refresh once a minute, so catalog changes in the admin need no new deployment.
export const revalidate = 60;

export default function Layout({ children }: { children: ReactNode }) {
    return <ShopDocument locale="en">{children}</ShopDocument>;
}
