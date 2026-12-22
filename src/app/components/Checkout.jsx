'use client'

import { useContext, useEffect, useRef, useState } from 'react';
import { BanknotesIcon, CheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useFormik } from 'formik';
import { object, string } from 'yup';
import AxiosInstance from '@/app/api/AxiosInstance';
import Button from '@/app/components/Button';
import CheckoutField, { control } from '@/app/components/CheckoutField';
import { SummaryBar, SummaryPanel } from '@/app/components/CheckoutSummary';
import ConfirmationModal from '@/app/components/ConfirmationModal';
import { CartContext } from '@/app/context/CartContext';
import { formatPrice } from '@/app/helpers/formatPrice';
import { localPhone } from '@/app/helpers/localPhone';
import { getTermsLink, getTexts } from '@/app/Lang/LangHelper';
import { countries } from '@/app/static/countries';
import { pickupAddress } from '@/app/static/siteContent';

// Pressing a submit button or a delivery option must not blur the current field: its error message would push the button away before the click ends.
const keepFocus = (event) => event.preventDefault();

const NOTE_LENGTH = 1000; // The same limit as in the API
const severalCountries = countries.length > 1;
const heading = 'font-display text-section font-medium';

// Shown only once the terms are written, see static/siteContent.ts
const TermsNote = ({ parts, href }) => href && (
    <p className="text-fine text-muted">
        {parts[0]} <a href={href} className="font-medium text-ink underline underline-offset-4 hover:text-ink-hover">{parts[1]}</a>.
    </p>
);

const DeliveryOption = ({ name, price, description, checked, onChange }) => (
    <label onMouseDown={keepFocus} className={`flex cursor-pointer items-start gap-3 px-3.5 py-3 ${checked ? 'border-2 border-ink bg-blush' : 'm-px border border-field hover:border-ink'}`}>
        <input type="radio" name="delivery_method" checked={checked} onChange={onChange} className="mt-1 h-4 w-4 flex-none border-field text-ink focus:ring-ink" />
        <span className="flex min-w-0 flex-auto flex-col">
            <span className="flex flex-wrap justify-between gap-x-4 font-semibold"><span>{name}</span><span>{price}</span></span>
            <span className="text-small text-muted">{description}</span>
        </span>
    </label>
);

const Checkout = ({ locale }) => {
    const state = useContext(CartContext);
    const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
    const [orderFailed, setOrderFailed] = useState(false);
    const [unavailable, setUnavailable] = useState([]); // Cart lines whose product the shop has deleted in the meantime
    const [emailChecked, setEmailChecked] = useState(false);
    const [returningCustomer, setReturningCustomer] = useState(false);
    const [lookupPending, setLookupPending] = useState(false);
    const [lookupError, setLookupError] = useState('');
    const lookupInFlight = useRef(false);
    const formRef = useRef(null);
    const texts = getTexts(locale);
    const page = texts.checkoutPage;
    const { deliveryMethod, setDeliveryMethod, isPickup } = state;

    useEffect(() => {
        if (emailChecked) formRef.current?.elements.phone_number.focus();
    }, [emailChecked]);

    // Define the Yup schema for form validation
    const checkoutSchema = object({
        email_address: string().required().email(),
        phone_number: string().required(),
        first_name: string().required().min(2),
        last_name: string().required().min(2),
        address: isPickup ? string() : string().required().min(2),
        apartment: string(),
        country_name: string(),
        country_code: string(),
        city: isPickup ? string() : string().required().min(2),
        postal_code: isPickup ? string() : string().required().min(2),
        note: string().max(NOTE_LENGTH),
    });

    const [initialFormValues, setInitialFormValues] = useState({
        email_address: '',
        phone_number: '',
        first_name: '',
        last_name: '',
        address: '',
        apartment: '',
        country_name: 'Serbia',
        country_code: '381',
        city: '',
        postal_code: '',
        note: '',
    });

    const calculateModifierPriceForOrderLine = (orderLine) => {

        const modsObj = orderLine.modifiers;
        let modifierPrice = 0;


        // 1) ako nema modifajera ili je prazan objekat
        if (!modsObj || Object.keys(modsObj).length === 0) {
            return modifierPrice;
        }

        // 2) pretvori vrednosti objekta u niz
        const modsArr = Object.values(modsObj);

        modsArr.forEach(m => {
            modifierPrice += Number(m.price);
        });

        return modifierPrice;
    }

    const formik = useFormik({
        initialValues: initialFormValues,
        validationSchema: emailChecked ? checkoutSchema : object({ email_address: string().trim().required().email() }),
        onSubmit: async (values) => {
            if (!emailChecked) {
                if (lookupInFlight.current) return;
                lookupInFlight.current = true;
                setLookupPending(true);
                setLookupError('');
                const email = values.email_address.trim();
                try {
                    const { data } = await AxiosInstance.post('customers/lookup', { email }, {
                        headers: { Locale: locale }
                    });
                    if (typeof data.exists !== 'boolean' || (data.exists && !data.user)) {
                        throw new Error('Invalid lookup response');
                    }
                    const user = data.exists ? data.user : {};
                    const shipping = data.exists ? (data.shipping ?? user) : {};
                    // A country the shop no longer delivers to falls back to Serbia.
                    const country = countries.find(item => item.name === shipping.country) ?? countries[0];
                    const countryName = country.name;
                    formik.resetForm({ values: {
                        email_address: email,
                        first_name: user.first_name ?? '',
                        last_name: user.last_name ?? '',
                        phone_number: '', // Always typed in, so that an old or wrong number is never reused
                        country_name: countryName,
                        country_code: country.phone,
                        address: shipping.address ?? '',
                        apartment: shipping.apartment ?? '',
                        city: shipping.city ?? '',
                        postal_code: shipping.postal_code ?? '',
                        note: ''
                    } });
                    setReturningCustomer(data.exists);
                    setEmailChecked(true);
                } catch (error) {
                    setLookupError(error.response?.status === 429 ? texts.customerLookup.rateLimit : texts.customerLookup.error);
                } finally {
                    lookupInFlight.current = false;
                    setLookupPending(false);
                }
                return;
            }
            if (state.cart.order_lines.length === 0) { // The customer may have removed everything in the meantime
                state.openCart();
                return;
            }
            values.phone_number = localPhone(values.phone_number, values.country_code);
            values.price = state.cart.subTotal;
            const orderLines = state.cart.order_lines;
            values.order_lines = orderLines.map((orderLine) => {

                const price = Number(orderLine.price) + calculateModifierPriceForOrderLine(orderLine);

                return {
                    price: price,
                    quantity: orderLine.quantity,
                    product_id: orderLine.id,
                    modifier_ids: orderLine.modifiers ? Object.values(orderLine.modifiers).map((modifier) => {
                        return modifier.id
                    }) : []
                }
            });

            setUnavailable([]);
            try {
                // The API sends emails before it responds; a short timeout would report a saved order as failed
                await AxiosInstance.post('orders/create', {
                    ...values,
                    delivery_method: deliveryMethod,
                    ...(isPickup && { address: '', apartment: '', city: '', postal_code: '' })
                }, { timeout: 60000 });
                setOrderFailed(false);
                formik.resetForm({ values: initialFormValues });
                formik.setErrors({});
            } catch (error) {
                const errors = error.response?.status === 422 ? error.response.data?.errors ?? {} : {};
                setUnavailable(orderLines.filter((_, index) => errors[`order_lines.${index}.product_id`]));
                setOrderFailed(true);
            } finally {
                setOpenConfirmationModal(true);
            }
        },
    });

    // Use useEffect to update formik values when initialFormValues change
    useEffect(() => {
        formik.setValues(initialFormValues);
    }, []);

    useEffect(() => {
        state.recalculateShippingPrice(formik.values.country_name);
    }, [state.cart.subTotal, formik.values.country_name, isPickup]);

    useEffect(() => {
        if (formik.submitCount > 0 && !formik.isSubmitting) formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
    }, [formik.submitCount, formik.isSubmitting]);

    useEffect(() => {
        // Code to parse URL parameters and update initialFormValues
        const params = new URLSearchParams(window.location.search);
        const email = params.get('email');
        const phone = params.get('phone');
        const firstName = params.get('first_name');
        const lastName = params.get('last_name');
        const address = params.get('address');
        const apartment = params.get('apartment');
        const countryName = params.get('country_name');
        const city = params.get('city');
        const postalCode = params.get('postal_code');

        setInitialFormValues((prevValues) => ({
            ...prevValues,
            email_address: email || prevValues.email_address,
            phone_number: phone || prevValues.phone_number,
            first_name: firstName || prevValues.first_name,
            last_name: lastName || prevValues.last_name,
            address: address || prevValues.address,
            apartment: apartment || prevValues.apartment,
            country_name: countryName || prevValues.country_name,
            city: city || prevValues.city,
            postal_code: postalCode || prevValues.postal_code,
            // ... other values ...
        }));
    }, []);

    const countryName = formik.values.country_name;
    const busy = lookupPending || formik.isSubmitting;
    const termsLink = getTermsLink(locale);
    const deliveryPrice = state.getDeliveryPrice(countryName);
    const total = state.cart.subTotal + state.getShippingPrice(countryName);
    const field = (name) => ({ formik, name, error: page.errors[name] });

    return (
        <>
            {/* Unmounted on close: an interrupted closing animation could leave the dialog blocking the page */}
            {openConfirmationModal && <ConfirmationModal setOpen={setOpenConfirmationModal} open locale={locale} failed={orderFailed} unavailable={unavailable} />}
            <main>
                <SummaryBar locale={locale} countryName={countryName} />
                <div className="mx-auto flex max-w-site flex-col gap-6 px-4 pb-10 pt-6 lg:gap-8 lg:px-6 lg:pb-18 lg:pt-9">
                    <h1 className="font-display text-title-sm font-medium lg:text-title">{page.title}</h1>
                    <div className="lg:flex lg:items-start lg:gap-12 xl:gap-20">
                        <form ref={formRef} noValidate onSubmit={formik.handleSubmit} className="mx-auto flex min-w-0 max-w-xl flex-auto flex-col gap-8 lg:mx-0 lg:max-w-none lg:gap-9">
                            <section aria-label={emailChecked ? undefined : page.contact} aria-labelledby={emailChecked ? 'contact-heading' : undefined} className="flex flex-col gap-5">
                                {emailChecked && (
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                        <h2 id="contact-heading" className={heading}>{page.contact}</h2>
                                        <p className="text-fine text-muted">{page.requiredFields[0]} <span className="text-danger">*</span> {page.requiredFields[1]}</p>
                                    </div>
                                )}
                                <CheckoutField
                                    {...field('email_address')}
                                    label={texts.emailAddress}
                                    required
                                    hint={emailChecked ? undefined : page.emailHint}
                                    type="email"
                                    autoComplete="email"
                                    disabled={busy}
                                    onChange={(e) => {
                                        formik.handleChange(e);
                                        setEmailChecked(false);
                                        setReturningCustomer(false);
                                        setLookupError('');
                                    }}
                                />
                                {lookupError && (
                                    <p role="alert" className="flex items-start gap-2.5 border border-danger bg-danger-soft px-3.5 py-3 text-small text-danger">
                                        <ExclamationTriangleIcon className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
                                        <span>{lookupError}</span>
                                    </p>
                                )}
                                {!emailChecked && <>
                                    <Button type="submit" size="lg" onMouseDown={keepFocus} className="w-full" busy={busy}>
                                        {busy ? texts.customerLookup.loading : texts.customerLookup.next}
                                    </Button>
                                    <TermsNote parts={page.emailTerms} href={termsLink} />
                                </>}
                                {emailChecked && returningCustomer && (
                                    <p role="status" className="flex items-start gap-2.5 border border-blush-deep bg-blush px-3.5 py-3 text-small">
                                        <CheckIcon className="mt-0.5 h-5 w-5 flex-none stroke-2 text-success" aria-hidden="true" />
                                        <span>{texts.customerLookup.returning}</span>
                                    </p>
                                )}
                                {emailChecked && <>
                                    <CheckoutField
                                        {...field('phone_number')}
                                        label={texts.phoneNumber}
                                        required
                                        hint={page.phoneHint}
                                        type="tel"
                                        autoComplete="tel-national"
                                        prefix={severalCountries ? (
                                            <select
                                                name="country_code"
                                                aria-label={page.countryCode}
                                                autoComplete="tel-country-code"
                                                value={formik.values.country_code}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                className={`${control} !w-28 flex-none border-1.5 border-field focus:border-ink`}
                                            >
                                                {countries.map(country => <option key={country.phone} value={country.phone}>+{country.phone}</option>)}
                                            </select>
                                        ) : (
                                            <span className="flex h-12 flex-none items-center border border-blush-deep bg-blush px-3">+{formik.values.country_code}</span>
                                        )}
                                    />
                                    <div className="grid grid-cols-2 items-start gap-3 lg:gap-4">
                                        <CheckoutField {...field('first_name')} label={texts.firstName} required autoComplete="given-name" />
                                        <CheckoutField {...field('last_name')} label={texts.lastName} required autoComplete="family-name" />
                                    </div>
                                </>}
                            </section>

                            {emailChecked && <>
                                <fieldset className="flex flex-col gap-3">
                                    <legend className={`${heading} mb-5`}>{page.deliveryMethod}</legend>
                                    <DeliveryOption
                                        {...page.delivery}
                                        price={deliveryPrice === 0 ? texts.cart.freeShipping : formatPrice(deliveryPrice)}
                                        checked={deliveryMethod === 'delivery'}
                                        onChange={() => setDeliveryMethod('delivery')}
                                    />
                                    <DeliveryOption
                                        name={page.pickup.name}
                                        price={texts.cart.freePickup}
                                        description={`${pickupAddress}, ${page.pickup.when}`}
                                        checked={isPickup}
                                        onChange={() => setDeliveryMethod('pickup')}
                                    />
                                    {!deliveryMethod && <p className="text-small text-muted">{page.chooseMethod}</p>}
                                    {isPickup && <p role="status" className="text-small">{page.pickup.arrange}</p>}
                                </fieldset>

                                {deliveryMethod === 'delivery' && <section aria-labelledby="shipping-heading" className="flex flex-col gap-5">
                                    <h2 id="shipping-heading" className={heading}>{texts.shippingAddress}</h2>
                                    <CheckoutField {...field('address')} label={texts.address} required autoComplete="address-line1" />
                                    <CheckoutField {...field('apartment')} label={texts.apartment} optional={page.optional} autoComplete="address-line2" />
                                    <div className="grid grid-cols-2 items-start gap-3 lg:gap-4">
                                        <CheckoutField {...field('city')} label={texts.city} required autoComplete="address-level2" />
                                        <CheckoutField {...field('postal_code')} label={texts.postalCode} required autoComplete="postal-code" />
                                    </div>
                                    {severalCountries ? (
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="country_name" className="text-small font-semibold">{texts.country}</label>
                                            <select
                                                id="country_name"
                                                name="country_name"
                                                autoComplete="country-name"
                                                value={countryName}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                className={`${control} border-1.5 border-field focus:border-ink`}
                                            >
                                                {countries.map(country => <option key={country.phone} value={country.name}>{page.countryNames[country.name] ?? country.name}</option>)}
                                            </select>
                                        </div>
                                    ) : (
                                        <p className="text-small text-muted">{texts.country}: <span className="font-medium text-ink">{page.countryNames[countryName] ?? countryName}</span></p>
                                    )}
                                </section>}
                                {/* The total and the button come after the choice: the customer agrees to the delivery cost by choosing delivery */}
                                {deliveryMethod && <>
                                    <CheckoutField {...field('note')} label={page.note} optional={page.optional} hint={isPickup ? page.pickup.noteHint : page.noteHint} multiline rows={3} maxLength={NOTE_LENGTH} />

                                    <div className="flex flex-col gap-3.5 border-t border-line pt-6">
                                        <p className="flex items-baseline justify-between gap-4 font-semibold">
                                            <span className="text-lg">{isPickup ? texts.cart.total : page.totalWithDelivery}</span>
                                            <span className="whitespace-nowrap text-xl">{formatPrice(total)}</span>
                                        </p>
                                        <p className="flex items-start gap-2.5 text-small">
                                            <BanknotesIcon className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
                                            <span>{isPickup ? page.pickup.payment : texts.willBeCharged}</span>
                                        </p>
                                        <Button type="submit" size="lg" onMouseDown={keepFocus} className="w-full" busy={formik.isSubmitting}>
                                            {formik.isSubmitting ? page.sending : texts.checkout}
                                        </Button>
                                        <TermsNote parts={isPickup ? page.pickup.orderTerms : page.orderTerms} href={termsLink} />
                                    </div>
                                </>}
                            </>}
                        </form>
                        <SummaryPanel locale={locale} countryName={countryName} />
                    </div>
                </div>
            </main>
        </>
    );
};

export default Checkout;
