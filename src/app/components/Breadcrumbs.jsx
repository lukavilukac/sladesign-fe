import { getHomeLink, getTexts } from '@/app/Lang/LangHelper';

const Breadcrumbs = ({ locale, current, className = '' }) => {
    const texts = getTexts(locale);

    return (
        <nav aria-label={texts.breadcrumbs} className={`text-fine text-muted ${className}`}>
            <a href={getHomeLink(locale)} className="underline hover:text-ink">{texts.homeName}</a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{current}</span>
        </nav>
    );
};

export default Breadcrumbs;
