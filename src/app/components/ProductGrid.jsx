import ProductCard from '@/app/components/ProductCard';

const ProductGrid = ({ products, productHref, locale, headingLevel, className = '' }) => (
    <ul role="list" className={`grid grid-cols-2 gap-x-3 gap-y-8 lg:gap-x-6 ${className}`}>
        {products.map(product => (
            <li key={product.id} className="flex min-w-0">
                <ProductCard product={product} href={`/${productHref}/${product.slug}`} locale={locale} headingLevel={headingLevel} />
            </li>
        ))}
    </ul>
);

export default ProductGrid;
