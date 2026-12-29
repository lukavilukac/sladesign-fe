import { Locale } from '@/app/interfaces/locale';

type Localized = Record<Locale, string>;

// Texts that only the shop owner can provide. While a value is empty the site shows nothing
// in its place: no placeholder and no link to an empty page.

// Footer
export const contact = {
    email: 'sladesignns@gmail.com',
    phone: ''
};

// Checkout: picking the order up in the shop. The same address is in the emails of the backend (Order::PICKUP_ADDRESS).
export const pickupAddress = 'Jovana Cvijića 39, Novi Sad';

// What happens with the link that brought the visitor. A part of the terms, and shown in the question about it (LinkConsent.tsx).
export const linkConsentTerms: Localized = {
    sr: `Ako dođete preko linka iz naše objave ili reklame, možemo da vas pitamo da li smemo da pratimo vaše posete. Samo ako prihvatite, vašem pregledaču dodeljujemo nasumičan broj, po kom ga prepoznajemo kada se vratite. Broj i naziv linka preko kog ste došli čuvamo u pregledaču. Kod nas uz taj broj beležimo kada ste i preko čega došli na sajt, koje proizvode ste otvorili i dodali u korpu, da li ste otvorili korpu i stranu za poručivanje, kao i greške pri poručivanju.

Ako poručite, istoriju poseta povezujemo sa porudžbinom, pa tada znamo da je vaša. Koristimo je samo da bismo znali koje objave i reklame donose porudžbine i gde kupci odustaju, i ne dajemo je nikome. Porudžbinu pripisujemo linku najduže 30 dana od dolaska preko njega. Broj važi godinu dana, a istoriju brišemo najkasnije godinu dana od prve zabeležene posete. Ostaju samo zbirni brojevi po mesecu i linku, bez podataka o tome ko je posetilac.

Pristanak možete da povučete u svakom trenutku: u dnu strane izaberite „Promeni pristanak“, pa „Ne prihvatam“. Tada brišemo broj, istoriju poseta i njenu vezu sa porudžbinom, a porudžbina i zbirni brojevi ostaju. Povlačenje ne utiče na dopuštenost onoga što smo beležili dok je pristanak važio. Ako ne prihvatite, u pregledaču čuvamo samo taj odgovor, godinu dana, da vas ne pitamo ponovo. Kupovina je ista i kada ne prihvatite.`,
    en: `If you come by a link from our post or ad, we may ask you whether we can follow your visits. Only if you accept, we give your browser a random number, by which we recognize it when you come back. The number and the name of the link that brought you are kept in the browser. With that number we record when and from where you came to the site, which products you opened and added to the cart, whether you opened the cart and the checkout, and errors at checkout.

If you order, we connect the history of visits with the order, so we then know that it is yours. We use it only to know which posts and ads lead to orders and where customers give up, and do not give it to anyone. An order is attributed to a link for up to 30 days after you came by it. The number is valid for a year, and we delete the history no later than a year after the first recorded visit. Only totals by month and link stay, without any data about who the visitor is.

You can withdraw your consent at any time: at the bottom of the page choose “Change consent”, then “Do not accept”. We then delete the number, the history of visits and its connection with the order, while the order and the totals stay. The withdrawal does not affect the lawfulness of what we recorded while the consent was valid. If you do not accept, we keep only that answer in the browser, for a year, so that we do not ask you again. Shopping is the same if you do not accept.`
};

// Pages /uslovi-koriscenja and /terms, with links in the footer and at checkout.
// An empty line starts a new paragraph, "## " a heading, and [text](address) is a link. Based on the Serbian Consumer Protection Act
// (Službeni glasnik RS 35/2026): the 14 days, the refund and the complaint deadlines are its minimum.
export const termsOfUse: Localized = {
    sr: `
Ovi uslovi važe za kupovinu na sajtu Sla Design. Primenjuje se pravo Republike Srbije, a prava koja imate po Zakonu o zaštiti potrošača važe u svakom slučaju.

## Podaci o prodavcu

SLAVICA BABIĆ PR PROIZVODNJA OSTALE ODEĆE SLA DESIGN NOVI SAD
Jovana Cvijića 39, Novi Sad
Matični broj: 64767097
PIB: 110260817
Email: sladesignns@gmail.com

## Porudžbina i cene

Proizvode dodajete u korpu, birate dostavu ili lično preuzimanje, upisujete podatke i potvrđujete porudžbinu. Potvrdu sa proizvodima, cenama i troškom dostave šaljemo na vaš email.

Cene su u dinarima. Trošak dostave i ukupan iznos vidite pre nego što poručite. Ako neki proizvod ne možemo da isporučimo, javljamo vam bez odlaganja.

## Plaćanje i dostava

Ako izaberete dostavu, plaćate pouzećem, kada paket stigne.

Za sada šaljemo samo na adrese u Srbiji, preko službe Post Express. Rok isporuke je od 1 do 5 radnih dana od porudžbine.

Kada pošaljemo paket, na vaš email stižu broj pošiljke i uputstvo kako da je pratite na [sajtu Pošte Srbije](https://www.posta.rs/lat/alati/pracenje-posiljke.aspx).

Dostava je 550 RSD bez obzira na težinu paketa, a besplatna je za porudžbine od 6.000 RSD. Cene službe možete da pogledate u [cenovniku Post Expressa](http://www.postexpress.rs/struktura/lat/cenovnik/cenovnik-unutrasnji-saobracaj.asp).

## Lično preuzimanje

Porudžbinu možete i sami da preuzmete, bez troška dostave. Adresa je Jovana Cvijića 39, Novi Sad, radnim danom po dogovoru.

Javićemo vam se da dogovorimo vreme. Sačekajte naš poziv ili poruku pre dolaska.

Plaćate gotovinom pri preuzimanju ili prenosom na račun. Broj računa dobijate kada se dogovorimo.

## Odustajanje od kupovine

Od kupovine možete da odustanete u roku od 14 dana od prijema proizvoda, bez navođenja razloga. Pošaljite obrazac sa dna ove strane ili svoju izjavu na sladesignns@gmail.com, a proizvod vratite najkasnije 14 dana posle toga na adresu Jovana Cvijića 39, Novi Sad. Trošak vraćanja plaćate vi. Proizvod možete da pogledate i probate kao u prodavnici. Ako je nošen, opran, oštećen ili korišćen više od toga, odgovarate za njegovu umanjenu vrednost. Novac vraćamo u zakonskom roku.

## Proizvodi po meri

Od kupovine proizvoda koji je napravljen prema vašim posebnim zahtevima ili jasno personalizovan za vas ne možete da odustanete, pa za njega nema povraćaja ni zamene. Izbor veličine, boje ili druge opcije ponuđene na sajtu ne znači da je proizvod napravljen po meri. Pravo na reklamaciju važi i za proizvode po meri.

## Reklamacije

Ako je proizvod oštećen, neispravan ili nije ono što ste poručili, pišite nam na sladesignns@gmail.com. Opišite problem i pošaljite dokaz o kupovini, na primer potvrdu porudžbine. Slika proizvoda nam pomaže da brže odgovorimo.

Prijem reklamacije potvrđujemo emailom. Trudimo se da odgovorimo istog dana, a najkasnije u roku od 8 dana. Reklamaciju rešavamo najkasnije u roku od 15 dana od dana kada ste je podneli.

Za nesaobraznost proizvoda odgovaramo u skladu sa zakonom.

Troškove slanja zbog opravdane reklamacije plaćamo mi. Originalno pakovanje nije uslov za reklamaciju.

## Rešavanje sporova

Ako niste zadovoljni odgovorom na reklamaciju, spor možete da rešavate i vansudski, pred telom za vansudsko rešavanje potrošačkih sporova. Spisak tih tela vodi ministarstvo nadležno za zaštitu potrošača. Možete da se obratite i nadležnom sudu.

## Vaši podaci

Za porudžbinu nam trebaju ime i prezime, email i telefon, a za dostavu i adresa. Koristimo ih da pripremimo i isporučimo porudžbinu, da vam pošaljemo potvrdu i broj pošiljke, da dogovorimo lično preuzimanje i da rešimo povraćaj ili reklamaciju. Podatke za dostavu dajemo službi koja nosi paket.

Posle porudžbine, vaš email, ime, prezime i adresa čuvaju se u pregledaču na uređaju sa kog ste poručili, da ih sledeći put ne upisujete ponovo. Telefon ne čuvamo u pregledaču. Sačuvane podatke možete da obrišete pri sledećem poručivanju: kada upišete email, kliknite na „Obriši sačuvane podatke“.

Sadržaj korpe čuva se u vašem pregledaču.

Da bismo znali kako se sajt koristi, brojimo posete i porudžbine, sa kog linka, sajta ili reklame dolaze, otvorene proizvode, dodavanja u korpu i greške pri poručivanju. Za sve posetioce čuvamo samo zbirne brojeve po danu, bez kolačića i bez podataka o tome ko je posetilac.

${linkConsentTerms.sr}

Možete da tražite uvid u svoje podatke, njihovu ispravku ili brisanje na sladesignns@gmail.com. Imate i pravo na pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti.

## Obrazac za odustajanje od ugovora

Popunite ga i pošaljite na sladesignns@gmail.com samo ako želite da odustanete od kupovine.

Za: SLAVICA BABIĆ PR PROIZVODNJA OSTALE ODEĆE SLA DESIGN NOVI SAD, Jovana Cvijića 39, Novi Sad, sladesignns@gmail.com
Obaveštavam vas da odustajem od ugovora o kupovini sledećih proizvoda:
Datum porudžbine:
Datum prijema:
Ime i prezime:
Adresa:
Datum:
Potpis (samo ako obrazac šaljete na papiru):
`,
    en: `
These terms apply to purchases on the Sla Design website. The law of the Republic of Serbia applies, and your rights under the Consumer Protection Act apply in every case. If the two versions differ, the Serbian one applies.

## Seller

SLAVICA BABIĆ PR PROIZVODNJA OSTALE ODEĆE SLA DESIGN NOVI SAD
Jovana Cvijića 39, Novi Sad
Registration number: 64767097
Tax number (PIB): 110260817
Email: sladesignns@gmail.com

## Orders and prices

You add products to the cart, choose delivery or pickup, enter your details and confirm the order. We email you a confirmation with the products, the prices and the delivery cost.

Prices are in Serbian dinars. You see the delivery cost and the total before you order. If we cannot deliver a product, we let you know without delay.

## Payment and delivery

If you choose delivery, you pay in cash when the package arrives.

For now we deliver only to addresses in Serbia, with Post Express. Delivery takes 1 to 5 working days from the order.

When we send the package, we email you the shipment number and instructions for tracking it on the [Serbian post office website](https://www.posta.rs/eng/alati/pracenje-posiljke.aspx).

Delivery costs 550 RSD regardless of the weight of the package and is free for orders from 6.000 RSD. You can see the courier’s own prices in the [Post Express price list](http://www.postexpress.rs/struktura/lat/cenovnik/cenovnik-unutrasnji-saobracaj.asp) (in Serbian).

## Pickup

You can also pick up the order yourself, without a delivery cost. The address is Jovana Cvijića 39, Novi Sad, on working days by arrangement.

We will contact you to arrange the time. Please wait for our call or message before you come.

You pay in cash at pickup or by bank transfer. You get the account number when we arrange the time.

## Cancelling a purchase

You can cancel a purchase within 14 days of receiving the product, without giving a reason. Send the form at the bottom of this page or your own statement to sladesignns@gmail.com, and return the product no later than 14 days after that to Jovana Cvijića 39, Novi Sad. You pay the return postage. You may look at the product and try it on as you would in a shop. If it has been worn, washed, damaged or used more than that, you are responsible for its reduced value. We refund you within the period set by law.

## Made-to-order products

You cannot cancel the purchase of a product that was made to your special requirements or clearly personalised for you, so it cannot be returned or exchanged. Choosing a size, a colour or another option offered on the website does not make a product made to order. The right to complain also applies to made-to-order products.

## Complaints

If a product is damaged, faulty or not what you ordered, write to us at sladesignns@gmail.com. Describe the problem and send proof of purchase, for example the order confirmation. A photo of the product helps us answer faster.

We confirm by email that we have received the complaint. We try to answer the same day, and answer within 8 days at the latest. We resolve the complaint no later than 15 days after you made it.

We are responsible for any lack of conformity of the product in accordance with the law.

We pay the postage for a justified complaint. The original packaging is not required for a complaint.

## Disputes

If you are not satisfied with our answer to a complaint, you can also resolve the dispute out of court, before a body for out-of-court resolution of consumer disputes. The list of these bodies is kept by the ministry responsible for consumer protection. You can also go to the competent court.

## Your data

For an order we need your name, email and phone number, and for delivery also your address. We use them to prepare and deliver the order, to send you the confirmation and the shipment number, to arrange a pickup and to handle a return or a complaint. We give the delivery details to the service that carries the package.

After an order, your email, name and address are kept in the browser on the device you ordered from, so that you do not have to enter them again next time. We do not keep the phone number in the browser. You can delete the saved details the next time you order: enter your email and click “Delete the saved details”.

The contents of the cart are kept in your browser.

To know how the site is used, we count visits and orders, the link, site or ad they come from, opened products, additions to the cart and errors at checkout. For all visitors we keep only totals per day, without cookies and without any data about who the visitor is.

${linkConsentTerms.en}

You can ask to see, correct or delete your data at sladesignns@gmail.com. You also have the right to complain to the Serbian Commissioner for Information of Public Importance and Personal Data Protection.

## Cancellation form

Fill it in and send it to sladesignns@gmail.com only if you want to cancel a purchase.

To: SLAVICA BABIĆ PR PROIZVODNJA OSTALE ODEĆE SLA DESIGN NOVI SAD, Jovana Cvijića 39, Novi Sad, sladesignns@gmail.com
I hereby give notice that I cancel my contract for the purchase of the following products:
Order date:
Date received:
Full name:
Address:
Date:
Signature (only if you send the form on paper):
`
};
