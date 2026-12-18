// Rows as even as possible with at most `max` in one row: 6 becomes 3 + 3, 7 becomes 4 + 3.
export function categoryColumns(count: number, max: number): number {
    return count > 0 ? Math.ceil(count / Math.ceil(count / max)) : 0;
}
