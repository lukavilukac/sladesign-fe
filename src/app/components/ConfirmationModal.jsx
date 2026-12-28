import { useContext } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { CheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import Button from '@/app/components/Button';
import { CartContext } from '@/app/context/CartContext';
import { keepMarks } from '@/app/helpers/link';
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

const ConfirmationModal = ({ setOpen, open, locale, failed = false, unavailable = [], tooMany = false, orderNumber }) => {
    const { isPickup, remove } = useContext(CartContext);
    const texts = getTexts(locale);
    const gone = texts.unavailable;
    const Icon = failed ? ExclamationTriangleIcon : CheckIcon;

    const handleClose = () => {
        if (failed) { // Keep the cart and the form so the customer can try again
            unavailable.forEach(remove); // An order with a deleted product would fail every time
            setOpen(false);
            return;
        }
        setOpen(false);
        window.location.href = keepMarks(getHomeLink(locale));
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
                            {unavailable.length > 0 ? gone.title : tooMany ? texts.tooManyOrders.title : failed ? getOrderErrorTitle(locale) : getConfirmationTitle(locale)}
                        </DialogTitle>
                        {unavailable.length > 0 ? <div className="mb-2 flex w-full flex-col gap-3 text-muted">
                            <p>{gone.description}</p>
                            <ul role="list" className="break-words font-medium text-ink">
                                {[...new Set(unavailable.map(orderLine => orderLine.name))].map(name => <li key={name}>{name}</li>)}
                            </ul>
                            <p>{gone.saved}</p>
                        </div> : <p className="mb-2 text-muted">
                            {tooMany ? texts.tooManyOrders.description : failed ? getOrderErrorDescription(locale) : isPickup ? texts.pickupConfirmation : getConfirmationDescription(locale)}
                        </p>}
                        {!failed && orderNumber && <p className="mb-2">
                            {texts.orderNumber}: <strong className="whitespace-nowrap font-semibold tracking-wider">{orderNumber}</strong>
                        </p>}
                        <Button size="md" className="w-full" onClick={handleClose}>
                            {unavailable.length > 0 ? gone.button : failed ? getOrderErrorButton(locale) : getConfirmationPageButton(locale)}
                        </Button>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default ConfirmationModal;
