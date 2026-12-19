import Button from '@/app/components/Button';
import { Locale } from '@/app/interfaces/locale';
import { getTexts } from '@/app/Lang/LangHelper';

// Shown inside the page frame when a page cannot read the catalog.
const LoadError = ({ locale }: { locale: Locale }) => {
    const texts = getTexts(locale).loadError;

    return (
        <main className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-18 text-center">
            <h1 className="font-display text-title-sm font-medium lg:text-title">{texts.title}</h1>
            <p className="mb-3 text-muted">{texts.text}</p>
            <Button size="md" onClick={() => window.location.reload()}>{texts.retry}</Button>
        </main>
    );
};

export default LoadError;
