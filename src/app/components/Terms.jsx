import { notFound } from 'next/navigation';
import { getTexts } from '@/app/Lang/LangHelper';
import { termsOfUse } from '@/app/static/siteContent';

// [text](address) becomes a link
const withLinks = (paragraph) => paragraph.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

    return link
        ? <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4 hover:text-ink-hover">{link[1]}</a>
        : part;
});

const Terms = ({ locale }) => {
    const text = termsOfUse[locale].trim();
    if (!text) notFound();

    return (
        <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 pb-12 pt-6 leading-relaxed lg:px-6 lg:pb-18 lg:pt-12">
            <h1 className="font-display text-title-sm font-medium lg:text-title">{getTexts(locale).footer.terms}</h1>
            {text.split(/\n\s*\n/).map((paragraph, index) => paragraph.startsWith('## ')
                ? <h2 key={index} className="mt-4 font-display text-xl font-medium">{paragraph.slice(3)}</h2>
                : <p key={index} className="whitespace-pre-line break-words">{withLinks(paragraph)}</p>)}
        </main>
    );
};

export default Terms;
