const assetBaseUrl = process.env.NEXT_PUBLIC_ASSET_BASE_URL
    || 'https://admin.sladesignshop.com';

export function assetUrl(path: string): string {
    // Only files kept by the backend need its origin; keep local assets and full URLs.
    if (!path || !/^\/?(storage|images)\//.test(path)) return path;

    return new URL('/' + path.replace(/^\//, ''), assetBaseUrl).href;
}
