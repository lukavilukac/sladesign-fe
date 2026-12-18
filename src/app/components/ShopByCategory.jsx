import CategoryGrid from '@/app/components/CategoryGrid';
import { getCategoriesAnchor, shopByCategoryString } from '@/app/Lang/LangHelper';

const ShopByCategory = ({ categories, locale }) => {
    if (categories.length === 0) return null;

    return (
        <section id={getCategoriesAnchor(locale)} aria-labelledby="categories-heading" className="mx-auto flex max-w-site scroll-mt-4 flex-col gap-4 px-4 pb-2 pt-10 lg:gap-6 lg:px-6 lg:pb-6 lg:pt-16">
            <h2 id="categories-heading" className="text-center font-display text-heading-sm font-medium lg:text-heading">
                {shopByCategoryString(locale)}
            </h2>
            <CategoryGrid categories={categories} />
        </section>
    );
};

export default ShopByCategory;
