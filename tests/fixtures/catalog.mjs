const picture = { id: 1, name: 'Test image', alt: 'Test accessory', path: '/storage/test-image.png', thumbnail_path: '/storage/test-image.png' };
export function catalog(locale = 'sr') {
    const product = {
        id: 9001, slug: 'test-product', name: locale === 'en' ? 'Test accessory' : 'Test ukras',
        description: locale === 'en'
            ? 'Synthetic test product with a detailed description of its materials, dimensions and handmade decorations. This additional text must remain fully available on the product page while category cards show only a short preview.'
            : 'Probni proizvod sa detaljnim opisom materijala, dimenzija i ručno izrađenih ukrasa. Dodatni tekst opisa treba da ostane dostupan na stranici proizvoda, dok kartice u kategoriji prikazuju samo kratak pregled.',
        price: '1000', product_image: picture,
        product_images: [picture, { ...picture, id: 2, name: 'Second image' }],
        modifier_groups: [{ id: 10, name: 'Size', modifiers: [
            { id: 102, value: 'Large', description: '', price: '300' },
            { id: 101, value: 'Small', description: '', price: '100' }
        ] }]
    };
    const simpleProduct = {
        ...product, id: 9002, slug: 'test-simple', name: locale === 'en' ? 'Simple accessory' : 'Obican ukras',
        price: '700', product_images: [picture], modifier_groups: []
    };
    const category = { id: 8001, slug: 'test-category', name: locale === 'en' ? 'Test category' : 'Test kategorija', description: locale === 'en' ? 'Test category description.' : 'Opis test kategorije.', category_image: picture };
    return { product, simpleProduct, category };
}

// Category 3 has no image and category 4 has a long name, as can happen in the admin.
export function categoryList(locale, count) {
    const { category } = catalog(locale);
    const longName = locale === 'en' ? 'Very long category name with supercalifragilistic hairbands' : 'Veoma dugačak naziv kategorije sa najprefinjenijim ukrasima';

    return Array.from({ length: count }, (_, index) => index === 0 ? category : {
        ...category,
        id: category.id + index,
        slug: `${category.slug}-${index + 1}`,
        name: index === 3 ? longName : `${category.name} ${index + 1}`,
        category_image: index === 2 ? null : category.category_image
    });
}

// The real API returns product lists without modifier_groups and product_images.
const listed = ({ modifier_groups: _groups, product_images: _images, ...product }) => product;

export function apiResponse(path, locale, categoryCount = 5) {
    const { product, simpleProduct, category } = catalog(locale);
    if (path.endsWith('/missing')) return null;
    if (path.startsWith('/api/link-tags/')) return { valid: ['test-tag', 'second-tag'].includes(path.split('/').at(-1)) };
    if (path === '/api/products/find-by-slug/test-modifiers') {
        return {
            ...product,
            modifier_groups: [...product.modifier_groups, {
                id: 20, name: 'Finish', required: true, modifiers: [
                    { id: 201, value: 'Premium', description: '', price: '100' },
                    { id: 202, value: 'Standard', description: '', price: '0' },
                    { id: 203, value: 'Gloss', description: '', price: '20' }
                ]
            }]
        };
    }
    if (path === '/api/categories') return categoryList(locale, categoryCount);
    if (path === '/api/products' || path.startsWith('/api/products/get-by-category-slug/')) return [listed(product), listed(simpleProduct)];
    if (path === '/api/products/find-by-slug/test-simple') return simpleProduct;
    if (path.startsWith('/api/products/find-by-slug/')) return product;
    if (path === '/api/products-and-categories') return [
        { ...product, thumbnail_path: '/storage/test-image.png', type: locale === 'en' ? 'product' : 'proizvod' },
        { ...category, thumbnail_path: '/storage/test-image.png', type: locale === 'en' ? 'category' : 'kategorija' }
    ];
    return null;
}
