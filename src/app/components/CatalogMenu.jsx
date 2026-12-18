import { Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import ShopImage from '@/app/components/ShopImage';
import { categoryColumns } from '@/app/helpers/categoryColumns';

// Phone and tablet: one under another. Desktop: the same rows as on the home page (see CategoryGrid), at most 5 in a row.
const list = 'flex flex-col lg:mx-auto lg:flex-row lg:flex-wrap lg:justify-center lg:gap-6'
    + ' lg:max-w-[calc((100%_-_4.5rem)_/_4_*_var(--cols)_+_(var(--cols)_-_1)_*_1.5rem)]';
const item = 'lg:w-[calc((100%_-_(var(--cols)_-_1)_*_1.5rem)_/_var(--cols)_-_0.1px)]';

const CatalogMenu = ({ name, categories, buttonClassName }) => (
    <Popover className="group/menu flex">
        <Popover.Backdrop className="fixed inset-0 z-10" />
        <Popover.Button className={`relative z-20 ${buttonClassName}`}>
            {name}
            <ChevronDownIcon className="hidden h-4 w-4 stroke-2 min-[360px]:block group-data-[open]/menu:rotate-180" aria-hidden="true" />
        </Popover.Button>

        <Transition
            as={Fragment}
            enter="transition-opacity ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
        >
            <Popover.Panel className="absolute inset-x-0 top-full z-20 max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-line bg-white shadow-lg">
                <div className="mx-auto max-w-site px-4 py-3 lg:px-6 lg:py-8">
                    <ul role="list" className={list} style={{ '--cols': categoryColumns(categories.length, 5) }}>
                        {categories.map(category => (
                            <li key={category.id} className={item}>
                                <a href={category.href} className="group flex min-h-12 items-center gap-3 py-2 hover:bg-blush lg:flex-col lg:gap-1.5 lg:py-0 lg:text-center lg:hover:bg-transparent">
                                    <span className={`relative block h-8 w-8 flex-none overflow-hidden lg:aspect-square lg:h-auto lg:w-full ${category.category_image ? 'bg-blush-deep' : 'bg-powder'}`}>
                                        <ShopImage image={category.category_image} sizes="(min-width: 1024px) 25vw, 32px" />
                                    </span>
                                    <span className="min-w-0 break-words font-medium lg:max-w-full lg:py-2 lg:font-display lg:text-card-sm lg:underline lg:decoration-accent lg:decoration-1.5 lg:underline-offset-6 lg:group-hover:text-ink-hover">
                                        {category.name}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </Popover.Panel>
        </Transition>
    </Popover>
);

export default CatalogMenu;
