import { assetUrl } from '@/app/helpers/assetUrl';

// Fills its parent, which must be positioned and have a size. Renders nothing when the admin has no image.
const ShopImage = ({ image, alt = '', className = '' }) => {
    const path = image?.path ?? image?.thumbnail_path;
    if (!path) return null;

    return <img src={assetUrl(path)} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${className}`} />;
};

export default ShopImage;
