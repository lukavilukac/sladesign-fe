import ShopImage from '@/app/components/ShopImage';
import { getTexts } from '@/app/Lang/LangHelper';

const About = ({ locale }) => {
    const texts = getTexts(locale).aboutPage;

    return (
        <main className="mx-auto grid max-w-site items-start gap-8 px-4 pb-12 pt-6 lg:grid-cols-2 lg:gap-16 lg:px-6 lg:pb-18 lg:pt-12">
            <figure className="flex flex-col gap-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush-deep">
                    <ShopImage image={{ path: '/images/front/about/slavica-babic.jpg' }} alt="Slavica Babic - Sla Design" sizes="(min-width: 1024px) 50vw, 100vw" priority />
                </div>
                <figcaption className="text-small italic text-muted">{texts.imgText2}</figcaption>
            </figure>
            <div className="flex max-w-xl flex-col gap-5 leading-relaxed">
                <div className="flex flex-col gap-1.5">
                    <h1 className="font-display text-title-sm font-medium lg:text-title">SLA Design</h1>
                    <p className="text-lg text-muted">{texts.imgText1}</p>
                </div>
                <p>{texts.p1}</p>
                <p>{texts.p2}</p>
                <p>{texts.p3}</p>
            </div>
        </main>
    );
};

export default About;
