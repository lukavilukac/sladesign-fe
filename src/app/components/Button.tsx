import { CheckIcon } from '@heroicons/react/24/outline';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'text';
type Size = 'sm' | 'md' | 'lg' | 'xl';

interface Look {
    variant?: Variant;
    size?: Size;
    busy?: boolean;
    done?: boolean;
    className?: string;
    children: ReactNode;
}

type ButtonProps = Look & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = Look & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const base = 'inline-flex items-center justify-center gap-2 border-1.5 text-center font-semibold transition-colors';

const variants: Record<Variant, string> = {
    primary: 'border-ink bg-ink text-white hover:border-ink-hover hover:bg-ink-hover disabled:border-disabled disabled:bg-disabled disabled:text-muted',
    secondary: 'border-ink bg-white text-ink hover:bg-blush disabled:border-disabled-line disabled:bg-white disabled:text-muted',
    text: 'border-transparent text-ink underline decoration-accent decoration-1.5 underline-offset-6 hover:bg-blush hover:text-ink-hover disabled:text-muted'
};

// A busy button is locked too, but must not look disabled.
const busyLook: Record<Variant, string> = {
    primary: 'border-ink-hover bg-ink-hover text-white cursor-wait',
    secondary: 'border-ink bg-white text-ink cursor-wait',
    text: 'border-transparent text-ink cursor-wait'
};

const doneLook = 'border-success bg-success-soft text-success';

const sizes: Record<Size, string> = {
    sm: 'min-h-11 py-1.5 text-small leading-tight',
    md: 'min-h-12 py-1.5 text-base leading-tight',
    lg: 'min-h-13 py-1.5 text-action',
    xl: 'min-h-15 py-1.5 text-card-sm'
};

const paddings: Record<Size, string> = { sm: 'px-3', md: 'px-5', lg: 'px-4', xl: 'px-4' };

const Button = ({ variant = 'primary', size = 'sm', busy = false, done = false, className = '', children, ...rest }: ButtonProps | LinkProps) => {
    const look = done ? doneLook : busy ? busyLook[variant] : variants[variant];
    const classes = `${base} ${sizes[size]} ${variant === 'text' ? 'px-2' : paddings[size]} ${look} ${className}`;
    const content = <>
        {done && <CheckIcon className="h-5 w-5 flex-none stroke-2" aria-hidden="true" />}
        {children}
    </>;

    if (rest.href !== undefined) {
        return <a {...rest} className={classes}>{content}</a>;
    }

    const { type = 'button', disabled, ...button } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return <button {...button} type={type} disabled={disabled || busy} aria-busy={busy || undefined} className={classes}>{content}</button>;
};

export default Button;
