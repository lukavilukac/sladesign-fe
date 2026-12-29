export const LangContent = {
    sr: {
        returningCustomer: {
            found: 'Vi ste već naručivali. Upišite broj telefona i proverite da li su ostali podaci ispravni.',
            forget: 'Obriši sačuvane podatke'
        },
        footerNavigation: {
            social: [
                {
                    name: 'Instagram',
                    href: 'https://www.instagram.com/sla_design_/',
                    icon: (props: any) => (
                        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                            <path
                                fillRule="evenodd"
                                d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ),
                },
                {
                    name: 'Facebook',
                    href: 'https://www.facebook.com/slasladesign/',
                    icon: (props: any) => (
                        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                            <path
                                fillRule="evenodd"
                                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ),
                },
            ]
        },
        mainNavigation: {
            categories: [
                {
                    name: 'Katalog',
                    featured: []
                }
            ],
        },
        about: 'O meni',
        addToCard: 'Dodaj u korpu',
        rightsReserved: 'Sva prava zadržana.',
        shopByCategory: 'Kupujte po kategorijama',
        quantity: 'Količina',
        close: 'Zatvori',
        remove: 'Izbaci',
        checkoutPageLink: 'porudzbina',
        shipping: 'Dostava',
        orderSummary: 'Pregled porudžbine',
        emailAddress: "Email adresa",
        phoneNumber: "Broj telefona",
        firstName: "Ime",
        lastName: "Prezime",
        address: "Adresa",
        apartment: "Stan, sprat",
        country: "Država",
        city: "Grad",
        postalCode: "Poštanski broj",
        shippingAddress: "Adresa za dostavu",
        willBeCharged: "Plaćate pouzećem, kada paket stigne.",
        checkout: "Poruči",
        orderErrorTitle: 'Ooops! Greška u sistemu.',
        orderErrorDescription: 'Porudžbina nije potvrđena. Vaša korpa i podaci su sačuvani, pokušajte ponovo.',
        orderErrorButton: 'Nazad na porudžbinu',
        tooManyOrders: {
            title: 'Previše pokušaja',
            description: 'Porudžbina nije poslata. Vaša korpa i podaci su sačuvani. Pokušajte ponovo malo kasnije ili nam pišite na sladesignns@gmail.com.'
        },
        unavailable: {
            title: 'Nije više u prodaji',
            description: 'Porudžbina nije poslata, jer u korpi imate nešto što više nije dostupno:',
            saved: 'Vaši podaci su sačuvani.',
            button: 'Izbaci iz korpe'
        },
        loadError: {
            title: 'Strana trenutno ne može da se učita',
            text: 'Pokušajte ponovo za nekoliko trenutaka. Vaša korpa je sačuvana.',
            retry: 'Pokušaj ponovo'
        },
        confirmationTitle: "Uspešna porudžbina!",
        orderNumber: 'Broj porudžbine',
        confirmationDescription: "Hvala vam na porudžbini! Primili smo vašu porudžbinu i uskoro ćemo je obraditi.",
        pickupConfirmation: 'Hvala vam na porudžbini! Javićemo vam se da dogovorimo vreme preuzimanja.',
        confirmationPageButton: "Nazad na početnu stranu",
        categoriesAnchor: 'kategorije',
        homeName: 'Početna',
        breadcrumbs: 'Putanja',
        categoriesTitle: 'Kategorije',
        closeCategories: 'Zatvori kategorije',
        emptyCategory: 'U ovoj kategoriji trenutno nema proizvoda.',
        featuredTitle: 'Izdvajamo iz ponude',
        addedToCart: 'Dodato u korpu',
        loading: 'Učitavamo…',
        addToCartError: 'Proizvod nije dodat. Pokušajte ponovo.',
        goToCart: 'Idi u korpu',
        descriptionTitle: 'Opis',
        gallery: {
            label: 'Slike proizvoda',
            image: 'Slika',
            previous: 'Prethodna slika',
            next: 'Sledeća slika'
        },
        browseCategories: 'Pogledaj kategorije',
        cart: {
            title: 'Korpa',
            items: 'Proizvodi u korpi',
            close: 'Zatvori korpu',
            decrease: 'Smanji količinu',
            increase: 'Povećaj količinu',
            untilFreeShipping: ['Još', 'do besplatne dostave'],
            freeShippingProgress: 'Do besplatne dostave',
            shippingIsFree: 'Dostava je besplatna',
            freeShipping: 'Besplatna',
            pickup: 'Lično preuzimanje',
            freePickup: 'Besplatno',
            pickupOffer: 'Ili besplatno lično preuzimanje u Novom Sadu.',
            products: 'Proizvodi',
            total: 'Ukupno',
            checkout: 'Nastavi na poručivanje',
            continueShopping: 'Nastavi kupovinu',
            emptyTitle: 'Vaša korpa je prazna',
            emptyText: 'Izaberite proizvod, pa će se pojaviti ovde.'
        },
        termsLink: '/uslovi-koriscenja',
        checkoutPage: {
            title: 'Porudžbina',
            editCart: 'Izmeni korpu',
            contact: 'Kontakt',
            requiredFields: ['Polja sa', 'su obavezna.'],
            optional: '(nije obavezno)',
            next: 'Dalje',
            emailHint: 'Ako ste već naručivali sa ovog uređaja, popunićemo vaše podatke, osim broja telefona.',
            phoneHint: 'Potreban nam je da dogovorimo dostavu ili preuzimanje. Upišite ga bez +381.',
            note: 'Napomena',
            noteHint: 'Na primer, kada vam odgovara dostava ili posebna želja za porudžbinu.',
            emailTerms: ['Kako koristimo vaš email piše u', 'uslovima korišćenja'],
            orderTerms: ['Porudžbina vas obavezuje na plaćanje pouzećem. Slanjem prihvatate', 'uslove korišćenja'],
            countryCode: 'Pozivni broj države',
            countryNames: { Serbia: 'Srbija' } as Record<string, string>,
            totalWithDelivery: 'Ukupno sa dostavom',
            deliveryMethod: 'Način isporuke',
            chooseMethod: 'Izaberite jedno da nastavite.',
            delivery: { name: 'Dostava na adresu', description: 'Post Express, od 1 do 5 radnih dana' },
            pickup: {
                name: 'Lično preuzimanje',
                when: 'radnim danom po dogovoru',
                arrange: 'Javićemo vam se da dogovorimo vreme. Sačekajte naš poziv ili poruku pre dolaska.',
                noteHint: 'Na primer, koji dan i vreme vam odgovaraju.',
                payment: 'Plaćate gotovinom pri preuzimanju ili prenosom na račun.',
                orderTerms: ['Porudžbina vas obavezuje na plaćanje. Slanjem prihvatate', 'uslove korišćenja']
            },
            sending: 'Šaljemo…',
            errors: {
                email_address: 'Upišite ispravnu email adresu, na primer ime@primer.rs.',
                phone_number: 'Upišite broj telefona, na primer 64 1234567.',
                first_name: 'Upišite ime, najmanje 2 slova.',
                last_name: 'Upišite prezime, najmanje 2 slova.',
                address: 'Upišite ulicu i broj.',
                city: 'Upišite grad ili mesto.',
                postal_code: 'Upišite poštanski broj, na primer 21000.'
            }
        },
        header: {
            logo: 'Sla Design, početna',
            navigation: 'Glavna navigacija',
            cart: 'Korpa, proizvoda'
        },
        search: {
            title: 'Pretraga',
            placeholder: 'Pretražite proizvode i kategorije',
            noResults: 'Nema rezultata. Probajte drugu reč.',
            error: 'Pretraga trenutno ne radi.',
            retry: 'Pokušaj ponovo'
        },
        hero: {
            welcome: 'Dobrodošli u',
            phrase: '...gde se moda i ljubav spajaju. Pronađite svoj jedinstveni modni detalj s nama.',
            imageAlt: 'Devojčica sa cvetnom trakom za kosu'
        },
        benefits: {
            label: 'Dostava, plaćanje i izrada',
            delivery: { name: 'Dostava 550 RSD', description: 'Post Express, od 1 do 5 radnih dana. Besplatna od 6.000 RSD u Srbiji. Ili besplatno lično preuzimanje u Novom Sadu.' },
            payment: { name: 'Plaćanje pouzećem', description: 'Plaćate kada paket stigne.' },
            handmade: { name: 'Ručni rad', description: 'Svaki detalj dizajnira i izrađuje Slavica.' }
        },
        footer: {
            label: 'Podnožje',
            terms: 'Uslovi korišćenja'
        },
        linkConsent: {
            title: 'Smemo li da pratimo vaše posete?',
            text: 'Ako prihvatite, beležimo preko kog linka ste došli i šta gledate, dodajete u korpu i poručujete, i to povezujemo sa vašom porudžbinom. Tako znamo koje objave i reklame donose kupce. Pristanak možete da povučete kad god želite, u dnu strane.',
            more: 'Više o tome',
            terms: ['Ko smo i koja prava imate piše u', 'uslovima korišćenja'],
            no: 'Ne prihvatam',
            yes: 'Prihvatam',
            current: { yes: 'Trenutno: prihvaćeno.', no: 'Trenutno: nije prihvaćeno.' },
            change: 'Promeni pristanak'
        },
        aboutPage: {
            imgText1: 'Kreacija sa dušom biohemičara.',
            imgText2: 'Moda sa srcem, za život sa stilom...',
            p1: 'Zdravo! Moje ime je Slavica i želela bih da podelim sa vama svoju priču. Rođena sam i odrasla u prelepom Novom Sadu, gde sam pohađala Svetinu gimnaziju. Bila sam uvek znatiželjna i strastvena prema hemiji i prirodnim naukama, i taj interes me je doveo do studiranja na Matematičkom fakultetu, sa posebnim fokusom na biohemiju.',
            p2: 'Sticanje diplome iz biohemije bilo je veliko dostignuće za mene, ali moj život nije bio ograničen samo na akademske uspehe. Oduvek sam bila kreativna duša, sa strašću prema umetnosti i dizajnu. Kako bih ispunila svoje kreativne ambicije, počela sam da se bavim pravljenjem modnih detalja iz hobija.',
            p3: "Vremenom, moj hobi je prerastao u nešto više. Rodio se brend Sladesign, u kojem se ističu inovativni i jedinstveni modni detalji koje sama dizajniram i izrađujem. Ono što me posebno ispunjava jeste sposobnost da svoju strast pretvorim u posao. Sladesign se razlikuje po svojoj originalnosti i kvalitetu. Moji proizvodi privlače pažnju svojim jedinstvenim dizajnom i pažljivom izradom.",
        }
    },
    en: {
        returningCustomer: {
            found: 'You have ordered before. Please enter your phone number and check that the other details are correct.',
            forget: 'Delete the saved details'
        },
        footerNavigation: {
            social: [
                {
                    name: 'Instagram',
                    href: 'https://www.instagram.com/sla_design_/',
                    icon: (props: any) => (
                        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                            <path
                                fillRule="evenodd"
                                d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ),
                },
                {
                    name: 'Facebook',
                    href: 'https://www.facebook.com/slasladesign/',
                    icon: (props: any) => (
                        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                            <path
                                fillRule="evenodd"
                                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ),
                },
            ]
        },
        mainNavigation: {
            categories: [
                {
                    name: 'Catalog',
                    featured: []
                }
            ],
        },
        about: 'About',
        addToCard: 'Add to cart',
        rightsReserved: 'All rights reserved.',
        shopByCategory: 'Shop by category',
        quantity: 'Quantity',
        close: 'Close',
        remove: 'Remove',
        checkoutPageLink: 'checkout',
        shipping: 'Delivery',
        orderSummary: 'Order summary',
        emailAddress: "Email address",
        phoneNumber: "Phone number",
        firstName: "First name",
        lastName: "Last name",
        address: "Address",
        apartment: "Apartment, floor",
        country: "Country",
        city: "City",
        postalCode: "Postal code",
        shippingAddress: "Delivery address",
        willBeCharged: "You pay in cash when the package arrives.",
        checkout: "Place order",
        orderErrorTitle: 'Oops! A system error occurred.',
        orderErrorDescription: 'Your order was not confirmed. Your cart and details are saved, please try again.',
        orderErrorButton: 'Back to checkout',
        tooManyOrders: {
            title: 'Too many attempts',
            description: 'Your order was not sent. Your cart and details are saved. Please try again a little later or write to us at sladesignns@gmail.com.'
        },
        unavailable: {
            title: 'No longer for sale',
            description: 'Your order was not sent, because something in your cart is no longer available:',
            saved: 'Your details are saved.',
            button: 'Remove from cart'
        },
        loadError: {
            title: 'This page cannot be loaded right now',
            text: 'Please try again in a few moments. Your cart is saved.',
            retry: 'Try again'
        },
        confirmationTitle: "Successful order!",
        orderNumber: 'Order number',
        confirmationDescription: "Thank you for your order! We've received your order, and we'll process it shortly.",
        pickupConfirmation: 'Thank you for your order! We will contact you to arrange the pickup time.',
        confirmationPageButton: "Back to home page",
        categoriesAnchor: 'categories',
        homeName: 'Home',
        breadcrumbs: 'Breadcrumbs',
        categoriesTitle: 'Categories',
        closeCategories: 'Close categories',
        emptyCategory: 'There are no products in this category at the moment.',
        featuredTitle: 'Featured products',
        addedToCart: 'Added to cart',
        loading: 'Loading…',
        addToCartError: 'The product was not added. Please try again.',
        goToCart: 'Go to cart',
        descriptionTitle: 'Description',
        gallery: {
            label: 'Product images',
            image: 'Image',
            previous: 'Previous image',
            next: 'Next image'
        },
        browseCategories: 'Browse categories',
        cart: {
            title: 'Cart',
            items: 'Products in the cart',
            close: 'Close cart',
            decrease: 'Decrease quantity',
            increase: 'Increase quantity',
            untilFreeShipping: ['Only', 'left to free delivery'],
            freeShippingProgress: 'Until free delivery',
            shippingIsFree: 'Delivery is free',
            freeShipping: 'Free',
            pickup: 'Pickup',
            freePickup: 'Free',
            pickupOffer: 'Or free pickup in Novi Sad.',
            products: 'Products',
            total: 'Total',
            checkout: 'Continue to checkout',
            continueShopping: 'Continue shopping',
            emptyTitle: 'Your cart is empty',
            emptyText: 'Choose a product and it will appear here.'
        },
        termsLink: '/terms',
        checkoutPage: {
            title: 'Checkout',
            editCart: 'Edit cart',
            contact: 'Contact',
            requiredFields: ['Fields with', 'are required.'],
            optional: '(optional)',
            next: 'Next',
            emailHint: 'If you have ordered from this device before, we will fill in your details, except your phone number.',
            phoneHint: 'We need it to arrange the delivery or the pickup. Enter it without +381.',
            note: 'Note',
            noteHint: 'For example, a good time for the delivery or a special request.',
            emailTerms: ['How we use your email is explained in the', 'terms of use'],
            orderTerms: ['The order obliges you to pay on delivery. By placing it you accept the', 'terms of use'],
            countryCode: 'Country calling code',
            countryNames: {} as Record<string, string>,
            totalWithDelivery: 'Total with delivery',
            deliveryMethod: 'Delivery or pickup',
            chooseMethod: 'Choose one to continue.',
            delivery: { name: 'Delivery to your address', description: 'Post Express, 1 to 5 working days' },
            pickup: {
                name: 'Pickup',
                when: 'on working days by arrangement',
                arrange: 'We will contact you to arrange the time. Please wait for our call or message before you come.',
                noteHint: 'For example, the day and time that suit you.',
                payment: 'You pay in cash at pickup or by bank transfer.',
                orderTerms: ['The order obliges you to pay. By placing it you accept the', 'terms of use']
            },
            sending: 'Sending…',
            errors: {
                email_address: 'Enter a valid email address, for example name@example.com.',
                phone_number: 'Enter your phone number, for example 64 1234567.',
                first_name: 'Enter your first name, at least 2 letters.',
                last_name: 'Enter your last name, at least 2 letters.',
                address: 'Enter the street and number.',
                city: 'Enter your city or town.',
                postal_code: 'Enter the postal code, for example 21000.'
            }
        },
        header: {
            logo: 'Sla Design, home',
            navigation: 'Main navigation',
            cart: 'Cart, items'
        },
        search: {
            title: 'Search',
            placeholder: 'Search products and categories',
            noResults: 'No results. Try another word.',
            error: 'Search is not working at the moment.',
            retry: 'Try again'
        },
        hero: {
            welcome: 'Welcome to',
            phrase: '...where fashion and love come together. Find your unique fashion detail with us.',
            imageAlt: 'Girl with a floral headband'
        },
        benefits: {
            label: 'Delivery, payment and handmade work',
            delivery: { name: 'Delivery 550 RSD', description: 'Post Express, 1 to 5 working days. Free from 6.000 RSD in Serbia. Or free pickup in Novi Sad.' },
            payment: { name: 'Cash on delivery', description: 'You pay when the package arrives.' },
            handmade: { name: 'Handmade', description: 'Every detail is designed and made by Slavica.' }
        },
        footer: {
            label: 'Footer',
            terms: 'Terms of use'
        },
        linkConsent: {
            title: 'May we follow your visits?',
            text: 'If you accept, we record which link brought you here and what you view, add to the cart and order, and connect it with your order. This tells us which posts and ads bring customers. You can withdraw your consent at any time, at the bottom of the page.',
            more: 'More about this',
            terms: ['Who we are and what rights you have is explained in the', 'terms of use'],
            no: 'Do not accept',
            yes: 'Accept',
            current: { yes: 'Now: accepted.', no: 'Now: not accepted.' },
            change: 'Change consent'
        },
        aboutPage: {
            imgText1: 'Creation with the soul of a biochemist.',
            imgText2: 'Fashion with heart, for a life with style...',
            p1: 'Hello! My name is Slavica, and I would like to share my story with you. I was born and raised in the beautiful city of Novi Sad, where I attended Gymnasium. I have always been curious and passionate about chemistry and natural sciences, and this interest led me to study at the Faculty of Mathematics, with a special focus on biochemistry.',
            p2: 'Obtaining a degree in biochemistry was a great achievement for me, but my life was not limited to academic success alone. I have always been a creative soul, with a passion for art and design. To fulfill my creative ambitions, I started making fashion accessories as a hobby.',
            p3: "Over time, my hobby evolved into something more. The Sladesign brand was born, featuring innovative and unique fashion accessories that I design and create myself. What particularly fulfills me is the ability to turn my passion into a profession. Sladesign stands out for its originality and quality. My products attract attention with their unique design and meticulous craftsmanship.",
        }
    }
}