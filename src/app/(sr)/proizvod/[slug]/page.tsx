import { assetUrl } from '@/app/helpers/assetUrl';
import Product from "@/app/components/Product";
import {getDataForProductPage} from "@/app/api/DataProvider";
import {Metadata} from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }):Promise<Metadata> => {
    const data = await getDataForProductPage(await params, 'sr');

    return {
        title: data.product.name,
        description: data.product.description,
        openGraph: {
            images: assetUrl(data.product.product_image.path)
        }
    }
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const locale = 'sr';

    const data = await getDataForProductPage(await params, locale);

    return <Product product={data.product} locale={locale} />;
}

export default page;
