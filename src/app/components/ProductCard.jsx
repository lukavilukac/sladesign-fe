import AddToCartButton from '@/app/components/AddToCartButton';
import ShopImage from '@/app/components/ShopImage';
import { formatPrice } from '@/app/helpers/formatPrice';

const ProductCard = ({ product, href, locale, headingLevel: Heading = 'h3' }) => (
    <article className="flex w-full min-w-0 flex-col gap-3.5 text-center">
        <a href={href} className="group flex flex-col gap-3.5">
            <span className="relative block aspect-[4/5] w-full overflow-hidden bg-blush-deep">
                <ShopImage image={product.product_image} sizes="(min-width: 1024px) 25vw, 50vw" />
            </span>
            <Heading className="break-words font-display text-card-sm font-medium underline-offset-4 group-hover:underline lg:text-card">
                {product.name}
            </Heading>
        </a>
        <p className="-mt-2 flex-auto font-medium text-muted">{formatPrice(product.price)}</p>
        <AddToCartButton product={product} locale={locale} />
    </article>
);

export default ProductCard;
