// Builds the product as the cart stores it. The product page and the cards must agree on this shape:
// the cart compares lines by id and by the serialized modifiers.
const sumModifiers = (modifiers) => Object.values(modifiers)
    .reduce((sum, modifier) => sum + Number(modifier?.price || 0), 0);

export function toCartProduct(product) {
    const basePrice = Number(product.basePrice ?? product.price ?? 0);
    const modifierGroups = (product.modifier_groups ?? []).filter(group => group.modifiers?.length > 0).map(group => ({
        ...group,
        modifiers: [...group.modifiers].sort((a, b) => Number(a.price || 0) - Number(b.price || 0))
    }));
    // The cheapest option of every group is selected first.
    const modifiers = Object.fromEntries(
        modifierGroups.map(group => [group.id, group.modifiers[0]])
    );

    return {
        ...product,
        modifier_groups: modifierGroups,
        modifiers,
        price: basePrice, // The cart adds modifier prices itself
        totalPrice: basePrice + sumModifiers(modifiers)
    };
}

export function withModifier(product, modifierGroupId, modifier) {
    const modifiers = { ...product.modifiers, [modifierGroupId]: modifier };

    return { ...product, modifiers, totalPrice: product.price + sumModifiers(modifiers) };
}
