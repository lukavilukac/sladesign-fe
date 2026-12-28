import { ChangeConsent } from '@/app/components/LinkConsent';
import { getAbout, getTermsLink, getTexts } from '@/app/Lang/LangHelper';
import { contact } from '@/app/static/siteContent';

const item = 'inline-flex min-h-11 items-center gap-1.5 px-3 text-small font-medium text-muted hover:bg-blush hover:text-ink';

const Footer = ({ navigation, locale }) => {
    const texts = getTexts(locale).footer;
    const termsLink = getTermsLink(locale);

    return (
        <footer className="mx-auto flex max-w-site flex-col items-center gap-2.5 px-4 pb-11 pt-9 lg:px-6">
            <nav aria-label={texts.label} className="flex flex-wrap justify-center gap-1">
                <div className="flex flex-wrap justify-center gap-1">
                    <a href={locale === 'en' ? '/about' : '/o-meni'} className={item}>{getAbout(locale)}</a>
                    {termsLink && <a href={termsLink} className={item}>{texts.terms}</a>}
                    <ChangeConsent className={item}>{getTexts(locale).linkConsent.change}</ChangeConsent>
                </div>
                <div className="flex flex-wrap justify-center gap-1">
                    {navigation.social.map(({ name, href, icon: Icon }) => (
                        <a key={name} href={href} className={item}>
                            <Icon className="h-5 w-5" aria-hidden="true" />
                            {name}
                        </a>
                    ))}
                </div>
            </nav>
            {(contact.email || contact.phone) && (
                <p className="flex flex-wrap justify-center gap-1">
                    {contact.email && <a href={`mailto:${contact.email}`} className={item}>{contact.email}</a>}
                    {contact.phone && <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className={item}>{contact.phone}</a>}
                </p>
            )}
            <p className="text-center text-fine text-muted">
                &copy; {new Date().getFullYear()} Sla Design. {getTexts(locale).rightsReserved}
            </p>
        </footer>
    );
};

export default Footer;
