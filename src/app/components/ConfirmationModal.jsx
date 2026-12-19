import { useContext } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { CheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import Button from '@/app/components/Button';
import { CartContext } from '@/app/context/CartContext';
import {
    getConfirmationDescription,
    getConfirmationPageButton,
    getConfirmationTitle,
    getHomeLink,
    getOrderErrorButton,
    getOrderErrorDescription,
    getOrderErrorTitle,
    getTexts
} from '@/app/Lang/LangHelper';

const ConfirmationModal = ({ setOpen, open, locale, failed = false }) => {
    const { destroy, isPickup } = useContext(CartContext);
    const Icon = failed ? ExclamationTriangleIcon : CheckIcon;

    const handleClose = () => {
        if (failed) { // Keep the cart and the form so the customer can try again
            setOpen(false);
            return;
        }
        destroy();
        setOpen(false);
        window.location.href = getHomeLink(locale);
    };

    return (
        <Dialog open={open} onClose={() => {}} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-ink/60" />
            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <DialogPanel className="flex w-full max-w-md flex-col items-center gap-3 bg-white px-7 pb-7 pt-8 text-center">
                        <span className={`flex h-14 w-14 items-center justify-center rounded-full ${failed ? 'bg-danger-soft text-danger' : 'bg-success-soft text-success'}`}>
                            <Icon className="h-7 w-7 stroke-2" aria-hidden="true" />
                        </span>
                        <DialogTitle className="mt-1 font-display text-section font-medium">
                            {failed ? getOrderErrorTitle(locale) : getConfirmationTitle(locale)}
                        </DialogTitle>
                        <p className="mb-2 text-muted">
                            {failed ? getOrderErrorDescription(locale) : isPickup ? getTexts(locale).pickupConfirmation : getConfirmationDescription(locale)}
                        </p>
                        <Button size="md" className="w-full" onClick={handleClose}>
                            {failed ? getOrderErrorButton(locale) : getConfirmationPageButton(locale)}
                        </Button>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default ConfirmationModal;
