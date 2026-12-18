import ProductGrid from '@/app/components/ProductGrid';
import { getTexts } from '@/app/Lang/LangHelper';

const TrendingProducts = ({ products, productHref, locale }) => {
    if (products.length === 0) return null;

    return (
        <section aria-labelledby="featured-heading" className="mx-auto flex max-w-site flex-col gap-4 px-4 pb-12 pt-10 lg:gap-6 lg:px-6 lg:pb-18 lg:pt-14">
            <h2 id="featured-heading" className="text-center font-display text-heading-sm font-medium lg:text-heading">
                {getTexts(locale).featuredTitle}
            </h2>
            <ProductGrid products={products} productHref={productHref} locale={locale} className="lg:grid-cols-4 lg:gap-y-10" />
        </section>
    );
};

export default TrendingProducts;
