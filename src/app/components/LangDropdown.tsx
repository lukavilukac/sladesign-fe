import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { Locale } from '@/app/interfaces/locale';

const LangDropdown = ({ locale, buttonClassName }: { locale: Locale, buttonClassName: string }) => {
    const other = locale === 'sr'
        ? { href: '/home', lang: 'en', label: 'English (EN)' }
        : { href: '/', lang: 'sr-Latn', label: 'Srpski (SR)' };
    const code = locale === 'sr' ? 'SR' : 'EN';

    return (
        <Menu as="div" className="relative">
            <MenuButton aria-label={`${locale === 'sr' ? 'Izaberite jezik' : 'Choose language'} (${code})`} className={buttonClassName}>
                {code}
                <ChevronDownIcon className="hidden h-4 w-4 stroke-2 lg:block" aria-hidden="true" />
            </MenuButton>
            <MenuItems transition className="absolute right-0 z-20 mt-1 w-44 border border-line bg-white py-1 shadow-lg transition-opacity duration-100 data-[closed]:opacity-0">
                <MenuItem>
                    <a href={other.href} lang={other.lang} hrefLang={other.lang} className="flex min-h-11 items-center px-4 text-small font-medium data-[focus]:bg-blush">
                        {other.label}
                    </a>
                </MenuItem>
            </MenuItems>
        </Menu>
    );
};

export default LangDropdown;
