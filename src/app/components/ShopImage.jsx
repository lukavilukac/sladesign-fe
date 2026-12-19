import Image from 'next/image';
import { assetUrl, canOptimize } from '@/app/helpers/assetUrl';

// Fills its parent, which must be positioned and have a size. Renders nothing when the admin has no image.
const ShopImage = ({ image, alt = '', sizes, priority = false, className = '' }) => {
    const src = assetUrl(image?.path ?? image?.thumbnail_path);
    if (!src) return null;

    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized={!canOptimize(src)} className={`object-cover ${className}`} />;
};

export default ShopImage;
