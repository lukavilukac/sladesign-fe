import Button from '@/app/components/Button';
import ShopImage from '@/app/components/ShopImage';
import { getCategoriesAnchor, getTexts } from '@/app/Lang/LangHelper';

const Landing = ({ locale, hasCategories }) => {
    const texts = getTexts(locale).hero;

    return (
        <section className="bg-powder lg:grid lg:min-h-[32.5rem] lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-3.5 px-4 pb-7 pt-8 lg:items-start lg:gap-5 lg:py-12 lg:pl-[max(1.5rem,calc((100vw_-_76rem)_/_2))] lg:pr-6">
                <h1 className="font-display text-hero-sm font-medium tracking-[-0.01em] lg:text-[3.25rem] lg:leading-[1.08] xl:text-hero">
                    {texts.welcome} <span className="whitespace-nowrap">Sla Design</span>
                </h1>
                <p className="max-w-[30rem] text-pretty text-[1.0625rem] leading-normal text-lead lg:text-xl lg:leading-normal">{texts.phrase}</p>
                {hasCategories && (
                    <Button size="lg" href={`#${getCategoriesAnchor(locale)}`} className="lg:mt-2 lg:min-h-[3.375rem] lg:px-7">
                        {getTexts(locale).browseCategories}
                    </Button>
                )}
            </div>
            <div className="relative h-[21.25rem] md:h-[28rem] lg:h-auto">
                <ShopImage
                    image={{ path: '/images/front/homepage/lana-model.jpg' }}
                    alt={texts.imageAlt}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    priority
                    className="object-[50%_18%] lg:object-[50%_22%]"
                />
            </div>
        </section>
    );
};

export default Landing;
