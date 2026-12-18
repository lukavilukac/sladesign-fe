import { useId } from 'react';
import { CheckIcon } from '@heroicons/react/24/outline';
import { formatPrice } from '@/app/helpers/formatPrice';

// Sizes and other options as buttons. With one group every button shows the full price,
// with more groups it shows only what the option adds.
const Modifiers = ({ product, onModifierChange }) => {
    const id = useId();
    const onlyGroup = product.modifier_groups.length === 1;

    const getPrice = (modifier) => {
        const price = Number(modifier.price || 0);
        if (onlyGroup) return formatPrice(product.price + price);

        return price > 0 ? `+${formatPrice(price)}` : '';
    };

    return product.modifier_groups.map(group => (
        <div key={group.id} role="group" aria-labelledby={`${id}-${group.id}`} className="flex flex-col gap-2.5">
            <p id={`${id}-${group.id}`} className="font-semibold">{group.name}</p>
            <div className="flex flex-wrap gap-2.5">
                {group.modifiers.map(modifier => {
                    const selected = product.modifiers[group.id].id === modifier.id;

                    return (
                        <button
                            key={modifier.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => onModifierChange(group.id, modifier)}
                            className={`flex min-h-[3.75rem] min-w-0 flex-[1_1_9.375rem] items-center justify-between gap-2 border-2 px-3 py-2 text-left ${selected ? 'border-ink bg-blush' : 'border-field bg-white hover:bg-blush'}`}
                        >
                            <span className="flex min-w-0 flex-col gap-0.5">
                                <span className="break-words font-semibold">{modifier.value}</span>{' '}
                                <span className="text-fine text-muted">
                                    {[modifier.description, getPrice(modifier)].filter(Boolean).join(', ')}
                                </span>
                            </span>
                            {selected && <CheckIcon className="h-5 w-5 flex-none stroke-2" aria-hidden="true" />}
                        </button>
                    );
                })}
            </div>
        </div>
    ));
};

export default Modifiers;
