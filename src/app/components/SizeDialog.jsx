import { useState } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import Button from '@/app/components/Button';
import Modifiers from '@/app/components/Modifiers';
import { toCartProduct, withModifier } from '@/app/helpers/cartProduct';
import { formatPrice } from '@/app/helpers/formatPrice';
import { getAddToCartString, getClose } from '@/app/Lang/LangHelper';

const SizeDialog = ({ product, locale, open, onClose, onAdd }) => {
    const [selection, setSelection] = useState(() => toCartProduct(product));

    return (
        <Dialog open={open} onClose={onClose} className="relative z-50">
            <DialogBackdrop transition className="fixed inset-0 bg-ink/60 transition-opacity duration-200 data-[closed]:opacity-0" />
            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-end justify-center sm:items-center sm:p-6">
                    <DialogPanel transition className="flex w-full max-w-md flex-col gap-5 bg-white p-5 transition duration-200 data-[closed]:translate-y-4 data-[closed]:opacity-0 sm:p-7">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex min-w-0 flex-col gap-1.5">
                                <DialogTitle className="break-words font-display text-section font-medium">{selection.name}</DialogTitle>
                                <p aria-live="polite" className="text-xl font-medium">{formatPrice(selection.totalPrice)}</p>
                            </div>
                            <button type="button" aria-label={getClose(locale)} onClick={onClose} className="-mr-2 -mt-1 flex h-11 w-11 flex-none items-center justify-center hover:bg-blush">
                                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>
                        <Modifiers
                            product={selection}
                            onModifierChange={(groupId, modifier) => setSelection(current => withModifier(current, groupId, modifier))}
                        />
                        <Button size="lg" className="w-full" onClick={() => onAdd(selection)}>{getAddToCartString(locale)}</Button>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default SizeDialog;
