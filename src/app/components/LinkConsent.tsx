'use client';

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import Button from '@/app/components/Button';
import { countAnswer } from '@/app/helpers/count';
import { answer, ask, checkLink, finishWithdrawal, isAsking, savedAnswer, subscribe, type Answer } from '@/app/helpers/rememberedLink';
import { Locale } from '@/app/interfaces/locale';
import { getCheckoutPageLink, getTermsLink, getTexts } from '@/app/Lang/LangHelper';
import { linkConsentTerms } from '@/app/static/siteContent';

// In the footer, for everyone who has answered: taking the consent back must be as easy as giving it.
export const ChangeConsent = ({ className, children }: { className: string, children: ReactNode }) => {
    const answered = useSyncExternalStore(subscribe, savedAnswer, () => null);

    return answered && <button type="button" onClick={ask} className={className}>{children}</button>;
};

// The question whether the shop may follow the visits of a visitor who came by a link with a tag. The shop works the same without an answer.
const LinkConsent = ({ locale }: { locale: Locale }) => {
    const asking = useSyncExternalStore(subscribe, isAsking, () => false);
    const box = useRef<HTMLElement>(null);
    const texts = getTexts(locale).linkConsent;
    const answered = asking && savedAnswer();

    useEffect(() => {
        void finishWithdrawal();
        // Not at checkout, where nothing should disturb: that order belongs to the link of this visit anyway.
        if (window.location.pathname !== `/${getCheckoutPageLink(locale)}`) checkLink();
    }, [locale]);

    useEffect(() => {
        const element = box.current;
        if (!asking || !element) return;
        const opener = savedAnswer() ? document.activeElement as HTMLElement : null; // The button in the footer
        if (opener) element.focus();

        // The page makes room, so that the question hides neither a button nor the end of the page (see globals.css).
        const { style } = document.documentElement;
        const observer = new ResizeObserver(() => style.setProperty('--question-height', `${window.innerHeight - element.getBoundingClientRect().top}px`));
        observer.observe(element);

        return () => {
            observer.disconnect();
            style.removeProperty('--question-height');
            opener?.focus({ preventScroll: true });
        };
    }, [asking]);

    const choose = (value: Answer) => {
        answer(value);
        countAnswer(value);
    };

    return (
        <div aria-live="polite">
            {asking && (
                <section
                    ref={box}
                    tabIndex={-1}
                    aria-labelledby="link-consent"
                    className="fixed inset-x-0 bottom-0 z-20 flex max-h-[80dvh] flex-col gap-3 border-t border-line bg-white p-4 shadow-[0_-6px_24px_rgba(51,42,45,0.14)] outline-none sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[26rem] sm:border sm:p-6"
                >
                    {/* On a small screen only the text scrolls, the buttons are always visible. The menus of the header open over all of it. */}
                    <div className="-m-1 flex flex-col gap-2 overflow-y-auto p-1 text-fine text-muted">
                        <p id="link-consent" className="font-display text-card-sm font-medium text-ink">{texts.title}</p>
                        <p>{texts.text}</p>
                        <details>
                            <summary className="cursor-pointer py-1 font-medium text-ink">{texts.more}</summary>
                            <div className="mt-1 flex flex-col gap-2">
                                {linkConsentTerms[locale].split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                                <p>{texts.terms[0]} <a href={getTermsLink(locale)} className="font-medium text-ink underline underline-offset-4 hover:text-ink-hover">{texts.terms[1]}</a>.</p>
                            </div>
                        </details>
                        {answered && <p className="font-medium text-ink">{texts.current[answered]}</p>}
                    </div>
                    {/* The yes stands out, but the no must stay as readable as the question, right below it: a consent that is hard to refuse is not valid */}
                    <div className="flex flex-col items-center">
                        <Button size="xl" className="w-full" onClick={() => choose('yes')}>{texts.yes}</Button>
                        <button type="button" onClick={() => choose('no')} className="min-h-11 px-3 text-fine font-medium underline underline-offset-4 hover:text-ink-hover">{texts.no}</button>
                    </div>
                </section>
            )}
        </div>
    );
};

export default LinkConsent;
