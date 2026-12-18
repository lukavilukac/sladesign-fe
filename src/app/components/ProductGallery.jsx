import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import ShopImage from '@/app/components/ShopImage';
import { getTexts } from '@/app/Lang/LangHelper';

const arrow = 'flex h-11 w-11 items-center justify-center border-1.5 border-line bg-white hover:bg-blush';

const ProductGallery = ({ product, locale }) => {
    const texts = getTexts(locale).gallery;
    const images = product.product_images?.length > 0 ? product.product_images : [product.product_image].filter(Boolean);
    const [current, setCurrent] = useState(0);
    const several = images.length > 1;
    const show = (index) => setCurrent((index + images.length) % images.length);

    return (
        <div role="group" aria-label={texts.label} className="flex min-w-0 flex-col gap-3">
            <div className="relative aspect-[39/40] w-full overflow-hidden bg-blush lg:aspect-square">
                <ShopImage image={images[current]} alt={images[current]?.alt || product.name} sizes="(min-width: 1024px) 50vw, 100vw" priority />
                {several && <>
                    <p aria-live="polite" className="absolute bottom-5 left-3.5 bg-white px-2.5 py-1 text-fine font-semibold">
                        {current + 1} / {images.length}
                    </p>
                    <div className="absolute bottom-3.5 right-3.5 flex gap-2">
                        <button type="button" aria-label={texts.previous} onClick={() => show(current - 1)} className={arrow}>
                            <ChevronLeftIcon className="h-5 w-5 stroke-2" aria-hidden="true" />
                        </button>
                        <button type="button" aria-label={texts.next} onClick={() => show(current + 1)} className={arrow}>
                            <ChevronRightIcon className="h-5 w-5 stroke-2" aria-hidden="true" />
                        </button>
                    </div>
                </>}
            </div>
            {several && (
                <div className="hidden grid-cols-4 gap-3 lg:grid">
                    {images.map((image, index) => (
                        <button
                            key={image.id}
                            type="button"
                            aria-label={`${texts.image} ${index + 1} / ${images.length}`}
                            aria-current={index === current ? 'true' : undefined}
                            onClick={() => show(index)}
                            className={`relative aspect-square overflow-hidden border-2 bg-blush ${index === current ? 'border-ink' : 'border-transparent'}`}
                        >
                            <ShopImage image={image} sizes="150px" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductGallery;
