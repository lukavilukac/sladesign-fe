import CategoryTile from '@/app/components/CategoryTile';
import { categoryColumns } from '@/app/helpers/categoryColumns';

// The column count comes from the number of categories, so it is passed to CSS as a variable: Tailwind cannot see
// class names built at runtime. The list is as wide as its columns and a shorter last row is centered.
// Phone: two in a row, an odd last one takes the whole row. A tile is never wider than 1/2 on a tablet and 1/4 on a desktop.
const list = 'flex w-full flex-wrap justify-center gap-x-3 gap-y-5 md:mx-auto md:gap-6'
    + ' md:[--cols:var(--cols-md)] md:max-w-[calc((100%_-_1.5rem)_/_2_*_var(--cols)_+_(var(--cols)_-_1)_*_1.5rem)]'
    + ' lg:[--cols:var(--cols-lg)] lg:max-w-[calc((100%_-_4.5rem)_/_4_*_var(--cols)_+_(var(--cols)_-_1)_*_1.5rem)]';
// 0.1px guards against a rounded-up width pushing the last tile to a new row.
const item = 'w-[calc((100%_-_0.75rem)_/_2_-_0.1px)] md:w-[calc((100%_-_(var(--cols)_-_1)_*_1.5rem)_/_var(--cols)_-_0.1px)]';
const wideItem = 'w-full md:w-[calc((100%_-_(var(--cols)_-_1)_*_1.5rem)_/_var(--cols)_-_0.1px)]';

const CategoryGrid = ({ categories }) => (
    <ul
        role="list"
        className={list}
        style={{ '--cols-md': categoryColumns(categories.length, 4), '--cols-lg': categoryColumns(categories.length, 5) }}
    >
        {categories.map((category, index) => {
            const wide = categories.length % 2 === 1 && index === categories.length - 1;

            return (
                <li key={category.id} className={wide ? wideItem : item}>
                    <CategoryTile
                        category={category}
                        imageClassName={`${wide ? 'aspect-[8/5]' : 'aspect-square'} md:aspect-[4/5]`}
                        sizes={`(min-width: 768px) 25vw, ${wide ? '100vw' : '50vw'}`}
                    />
                </li>
            );
        })}
    </ul>
);

export default CategoryGrid;
