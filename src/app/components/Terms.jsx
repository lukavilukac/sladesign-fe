import { notFound } from 'next/navigation';
import { getTexts } from '@/app/Lang/LangHelper';
import { termsOfUse } from '@/app/static/siteContent';

const Terms = ({ locale }) => {
    const text = termsOfUse[locale].trim();
    if (!text) notFound();

    return (
        <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 pb-12 pt-6 leading-relaxed lg:px-6 lg:pb-18 lg:pt-12">
            <h1 className="font-display text-title-sm font-medium lg:text-title">{getTexts(locale).footer.terms}</h1>
            {text.split(/\n\s*\n/).map((paragraph, index) => <p key={index} className="whitespace-pre-line">{paragraph}</p>)}
        </main>
    );
};

export default Terms;
