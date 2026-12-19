import { getReturnTerms, getTexts } from '@/app/Lang/LangHelper';
import { confirmedClaims } from '@/app/static/siteContent';

const Stimilation = ({ locale }) => {
    const texts = getTexts(locale).benefits;
    const items = [
        texts.delivery,
        texts.payment,
        texts.handmade,
        { name: texts.returnsTitle, description: getReturnTerms(locale) },
        confirmedClaims.longWarranty && texts.longWarranty,
        confirmedClaims.naturalMaterials && texts.naturalMaterials
    ].filter(Boolean);

    return (
        <section aria-label={texts.label} className="border-y border-line">
            <ul role="list" className="mx-auto flex max-w-site flex-wrap justify-center gap-x-8 gap-y-6 px-4 py-8 lg:px-6 lg:py-12">
                {items.map(item => (
                    <li key={item.name} className="flex w-full flex-col items-center gap-1.5 text-center sm:w-[calc(50%_-_1rem)] lg:w-auto lg:min-w-60 lg:flex-1">
                        <h3 className="font-display text-xl font-medium leading-snug">{item.name}</h3>
                        <p className="max-w-xs text-pretty text-small text-muted">{item.description}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Stimilation;
