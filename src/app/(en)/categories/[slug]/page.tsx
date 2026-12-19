import Categories from "@/app/components/Categories";
import Stimilation from "@/app/components/Stimilation";
import {getDataForCategoriesPage} from "@/app/api/DataProvider";



const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const locale = 'en';
    const data = await getDataForCategoriesPage(await params, locale);

    return (
        <>
            <Categories
                categories={data.categories}
                products={data.products}
                productHref={data.productHref}
                locale={locale}
            />
            <Stimilation locale={locale} />
        </>
    )
}

export default page;
