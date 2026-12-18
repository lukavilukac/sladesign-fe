import ShopImage from '@/app/components/ShopImage';

const CategoryTile = ({ category, imageClassName, sizes }) => (
    <a href={category.href} className="group flex flex-col gap-1.5 text-center">
        <span className={`relative block w-full overflow-hidden ${category.category_image ? 'bg-blush-deep' : 'bg-powder'} ${imageClassName}`}>
            <ShopImage image={category.category_image} sizes={sizes} />
        </span>
        <span className="flex min-h-11 items-center justify-center px-1 py-1.5 font-display text-action font-medium underline decoration-accent decoration-1.5 underline-offset-6 group-hover:text-ink-hover lg:text-card-sm">
            <span className="min-w-0 break-words">{category.name}</span>
        </span>
    </a>
);

export default CategoryTile;
