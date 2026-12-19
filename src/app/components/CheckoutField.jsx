import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export const control = 'block h-12 w-full rounded-none bg-white px-3.5 text-base text-ink focus:ring-0 disabled:bg-disabled disabled:text-muted';

const CheckoutField = ({ formik, name, label, error, required = false, optional, hint, prefix, multiline = false, className = '', ...input }) => {
    const invalid = Boolean(formik.touched[name] && formik.errors[name]);
    const Control = multiline ? 'textarea' : 'input';
    const description = [hint && `${name}-hint`, invalid && `${name}-error`].filter(Boolean).join(' ') || undefined;

    return (
        <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
            <label htmlFor={name} className="text-small font-semibold leading-snug">
                {label}
                {required && <> <span className="text-danger">*</span></>}
                {optional && <> <span className="font-normal text-muted">{optional}</span></>}
            </label>
            <div className="flex gap-2">
                {prefix}
                <Control
                    type={multiline ? undefined : 'text'}
                    {...input}
                    id={name}
                    name={name}
                    required={required}
                    value={formik.values[name]}
                    onChange={input.onChange ?? formik.handleChange}
                    onBlur={formik.handleBlur}
                    aria-invalid={invalid}
                    aria-describedby={description}
                    className={`${control} min-w-0 flex-auto ${multiline ? '!h-auto min-h-24 resize-y py-3' : ''} ${invalid ? 'border-2 border-danger focus:border-danger' : 'border-1.5 border-field focus:border-ink'}`}
                />
            </div>
            {hint && <p id={`${name}-hint`} className="text-fine text-muted">{hint}</p>}
            {invalid && (
                <p id={`${name}-error`} className="flex items-start gap-1.5 text-fine text-danger">
                    <ExclamationTriangleIcon className="mt-0.5 h-4 w-4 flex-none stroke-2" aria-hidden="true" />
                    <span>{error}</span>
                </p>
            )}
        </div>
    );
};

export default CheckoutField;
