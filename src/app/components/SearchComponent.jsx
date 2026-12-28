import { useRef, useState } from 'react';
import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions, Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import AxiosInstance from '@/app/api/AxiosInstance';
import Button from '@/app/components/Button';
import ShopImage from '@/app/components/ShopImage';
import { keepMarks } from '@/app/helpers/link';
import { getClose, getTexts } from '@/app/Lang/LangHelper';

const MIN_LENGTH = 2;
const MAX_RESULTS = 20;

const paths = { category: 'categories', kategorija: 'kategorije' };

const SearchComponent = ({ locale, buttonClassName }) => {
    const texts = getTexts(locale).search;
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [items, setItems] = useState(null);
    const [failed, setFailed] = useState(false);
    const loading = useRef(false);

    // The list is read once, when the search is opened for the first time.
    const load = async () => {
        if (items || loading.current) return;
        loading.current = true;
        setFailed(false);
        try {
            const { data } = await AxiosInstance.get('products-and-categories', { headers: { Locale: locale } });
            setItems(data.map(item => ({ ...item, href: `/${paths[item.type] ?? item.type}/${item.slug}` })));
        } catch {
            setFailed(true);
        } finally {
            loading.current = false;
        }
    };

    const openSearch = () => {
        setQuery('');
        setOpen(true);
        load();
    };

    const term = query.trim().toLowerCase();
    const searching = term.length >= MIN_LENGTH;
    const results = searching && items ? items.filter(item => item.name.toLowerCase().includes(term)).slice(0, MAX_RESULTS) : [];

    return <>
        <button type="button" aria-label={texts.title} onClick={openSearch} className={buttonClassName}>
            <MagnifyingGlassIcon className="h-5 w-5 flex-none stroke-2" aria-hidden="true" />
            <span className="hidden lg:inline">{texts.title}</span>
        </button>

        <Dialog open={open} onClose={setOpen} aria-label={texts.title} className="relative z-50">
            <DialogBackdrop transition className="fixed inset-0 bg-ink/60 transition-opacity duration-200 data-[closed]:opacity-0" />
            <div className="fixed inset-0 overflow-y-auto sm:px-6 sm:py-20">
                <DialogPanel transition className="mx-auto w-full max-w-2xl bg-white transition-opacity duration-200 data-[closed]:opacity-0">
                    <Combobox onChange={(item) => { if (item) window.location.href = keepMarks(item.href); }}>
                        <div className="flex items-center gap-1 border-b border-line py-1.5 pl-4 pr-1.5">
                            <MagnifyingGlassIcon className="h-5 w-5 flex-none text-muted" aria-hidden="true" />
                            <ComboboxInput
                                autoFocus
                                autoComplete="off"
                                aria-label={texts.title}
                                placeholder={texts.placeholder}
                                onChange={(event) => setQuery(event.target.value)}
                                className="h-12 min-w-0 flex-auto border-0 bg-transparent px-2 text-base text-ink placeholder:text-muted focus:ring-0"
                            />
                            <button type="button" aria-label={getClose(locale)} onClick={() => setOpen(false)} className="flex h-11 w-11 flex-none items-center justify-center hover:bg-blush">
                                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>
                        {results.length > 0 && (
                            <ComboboxOptions static as="ul" className="max-h-[60vh] overflow-y-auto p-2">
                                {results.map(item => (
                                    <ComboboxOption as="li" key={`${item.type}-${item.id}`} value={item} className="flex min-h-14 cursor-pointer items-center gap-3 px-2 py-1.5 data-[focus]:bg-blush">
                                        <span className="relative block h-11 w-11 flex-none overflow-hidden bg-blush-deep">
                                            <ShopImage image={{ path: item.thumbnail_path }} sizes="44px" />
                                        </span>
                                        <span className="min-w-0 break-words font-medium">{item.name}</span>
                                    </ComboboxOption>
                                ))}
                            </ComboboxOptions>
                        )}
                    </Combobox>
                    <div role="status" className="text-muted empty:hidden [&>*]:px-4 [&>*]:py-6">
                        {searching && !items && !failed && <p>{getTexts(locale).loading}</p>}
                        {searching && items && results.length === 0 && <p>{texts.noResults}</p>}
                        {failed && (
                            <div className="flex flex-wrap items-center gap-4">
                                <p>{texts.error}</p>
                                <Button variant="secondary" onClick={load}>{texts.retry}</Button>
                            </div>
                        )}
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    </>;
};

export default SearchComponent;
