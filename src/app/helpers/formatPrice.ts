// 3600 and "3600.00" become "3.600 RSD" in both languages. Display only: totals are still computed from raw numbers.
export function formatPrice(value: number | string): string {
    const [whole, decimals] = Number(value).toFixed(2).split('.');
    const grouped = whole.replace(/\B(?=(\d{3})+$)/g, '.');

    return `${grouped}${decimals === '00' ? '' : `,${decimals}`} RSD`;
}
