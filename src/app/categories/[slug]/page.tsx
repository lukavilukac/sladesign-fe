import Categories from "@/app/components/Categories";
import Stimilation from "@/app/components/Stimilation";
import RootLayoutEng from "@/app/layouteng";
import {getDataForCategoriesPage} from "@/app/api/DataProvider";



const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const locale = 'en';
    const data = await getDataForCategoriesPage(await params, locale);

    return (
        <RootLayoutEng>
            <Categories
                categories={data.categories}
                products={data.products}
                productHref={data.productHref}
                locale={locale}
            />
            <Stimilation locale={locale} />
        </RootLayoutEng>
    )
}

export default page;
