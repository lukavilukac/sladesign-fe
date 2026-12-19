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

// Benefits on the home and category pages, and the product page.
export const returnTerms: Localized = {
    sr: 'Povraćaj u roku od 14 dana od prijema. Slanje nazad plaća kupac.',
    en: 'Returns within 14 days of receipt. The customer pays the return postage.'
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

Plaćate gotovinom pri preuzimanju ili prenosom na račun pre dolaska. Broj računa dobijate kada se dogovorimo.

Porudžbinu čuvamo 7 dana od dana poručivanja. Ako je do tada ne preuzmete, otkazujemo je i vraćamo novac ako ste ga uplatili.

Pravo na odustanak od kupovine i pravo na reklamaciju imate i kada porudžbinu preuzmete lično. Rokovi koji teku od prijema ili isporuke tada se računaju od dana preuzimanja.

## Odustanak od kupovine i povraćaj

Od kupovine možete da odustanete u roku od 14 dana od dana kada ste primili proizvod, bez navođenja razloga. Ako proizvodi iz iste porudžbine stižu odvojeno, rok se računa od prijema poslednjeg.

Pre isteka tog roka pošaljite izjavu o odustanku na sladesignns@gmail.com. Možete da iskoristite obrazac sa dna ove strane ili da nam to jasno napišete svojim rečima.

Proizvod pošaljite nazad, ili ga po dogovoru donesite na adresu Jovana Cvijića 39, Novi Sad, najkasnije 14 dana od dana kada ste poslali izjavu. Trošak slanja nazad plaćate vi.

Proizvod treba da bude nekorišćen i u originalnom pakovanju. Možete da ga pogledate i probate kao u prodavnici. Ako je korišćen više od toga, odgovarate za umanjenu vrednost proizvoda.

## Vraćanje novca

Vraćamo vam cenu proizvoda i trošak dostave koji ste platili, najkasnije 14 dana od dana kada primimo izjavu o odustanku. Sa isplatom možemo da sačekamo dok proizvod ne stigne ili dok nam ne pošaljete dokaz da ste ga poslali.

Novac vraćamo na isti način na koji ste platili, ili na drugi način ako se sa tim izričito složite, na primer na tekući račun. Vraćanje novca vam ne naplaćujemo.

## Zamena

Proizvod možete da zamenite ako željeni proizvod imamo na lageru. Pišite nam na sladesignns@gmail.com pre nego što ga pošaljete ili donesete, da se dogovorimo.

## Proizvodi po meri

Od kupovine proizvoda koji je napravljen prema vašim posebnim zahtevima ili jasno personalizovan za vas ne možete da odustanete, pa za njega nema povraćaja ni zamene. Izbor veličine, boje ili druge opcije ponuđene na sajtu ne znači da je proizvod napravljen po meri. Pravo na reklamaciju važi i za proizvode po meri.

## Reklamacije

Ako je proizvod oštećen, neispravan ili nije ono što ste poručili, pišite nam na sladesignns@gmail.com. Opišite problem i pošaljite dokaz o kupovini, na primer potvrdu porudžbine. Slika proizvoda nam pomaže da brže odgovorimo.

Prijem reklamacije potvrđujemo emailom. Trudimo se da odgovorimo istog dana, a najkasnije u roku od 8 dana. Reklamaciju rešavamo najkasnije u roku od 15 dana od dana kada ste je podneli.

Po zakonu odgovaramo za nesaobraznost proizvoda koja se pojavi u roku od dve godine od isporuke. Možete da tražite besplatnu popravku ili zamenu, umanjenje cene ili raskid ugovora, pod uslovima iz zakona. Ako se nedostatak pojavi u prvih 30 dana od isporuke, možete odmah da birate između zamene, umanjenja cene i raskida ugovora.

Troškove slanja zbog opravdane reklamacije plaćamo mi. Originalno pakovanje nije uslov za reklamaciju.

## Rešavanje sporova

Ako niste zadovoljni odgovorom na reklamaciju, spor možete da rešavate i vansudski, pred telom za vansudsko rešavanje potrošačkih sporova. Spisak tih tela vodi ministarstvo nadležno za zaštitu potrošača. Možete da se obratite i nadležnom sudu.

## Vaši podaci

Za porudžbinu nam trebaju ime i prezime, email i telefon, a za dostavu i adresa. Koristimo ih da pripremimo i isporučimo porudžbinu, da vam pošaljemo potvrdu i broj pošiljke, da dogovorimo lično preuzimanje i da rešimo povraćaj ili reklamaciju. Podatke za dostavu dajemo službi koja nosi paket.

Na početku poručivanja upisujete email. Proveravamo da li je sa njim već poručivano i, ako jeste, popunjavamo ime, prezime i adresu iz prethodne porudžbine. Telefon uvek upisujete ponovo. Pre slanja možete sve da ispravite.

Sadržaj korpe čuva se u vašem pregledaču.

Možete da tražite uvid u svoje podatke, njihovu ispravku ili brisanje na sladesignns@gmail.com. Imate i pravo na pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti.

## Obrazac za odustanak od ugovora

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

You pay in cash at pickup or by bank transfer before you come. You get the account number when we arrange the time.

We keep the order for 7 days from the day it was placed. If you do not pick it up by then, we cancel it and return the money if you have paid it.

You can also cancel the purchase or make a complaint when you pick up the order yourself. The periods that start on receipt or delivery then start on the day of pickup.

## Cancelling a purchase and returns

You can cancel a purchase within 14 days of the day you received the product, without giving a reason. If products from one order arrive separately, the period starts when the last one arrives.

Before the period ends, send a cancellation statement to sladesignns@gmail.com. You can use the form at the bottom of this page or tell us clearly in your own words.

Send the product back, or bring it by arrangement to Jovana Cvijića 39, Novi Sad, no later than 14 days after you sent the statement. You pay the return postage.

The product should be unused and in its original packaging. You may look at it and try it on as you would in a shop. If it has been used more than that, you are responsible for its reduced value.

## Refunds

We refund the price of the product and the delivery cost you paid, no later than 14 days after we receive your cancellation statement. We may wait with the payment until the product arrives or until you send us proof that you have posted it.

We refund you the same way you paid, or in another way if you expressly agree, for example to a bank account. We do not charge you for the refund.

## Exchanges

You can exchange a product if the one you want is in stock. Write to us at sladesignns@gmail.com before you send or bring it, so that we can arrange it.

## Made-to-order products

You cannot cancel the purchase of a product that was made to your special requirements or clearly personalised for you, so it cannot be returned or exchanged. Choosing a size, a colour or another option offered on the website does not make a product made to order. The right to complain also applies to made-to-order products.

## Complaints

If a product is damaged, faulty or not what you ordered, write to us at sladesignns@gmail.com. Describe the problem and send proof of purchase, for example the order confirmation. A photo of the product helps us answer faster.

We confirm by email that we have received the complaint. We try to answer the same day, and answer within 8 days at the latest. We resolve the complaint no later than 15 days after you made it.

By law we are responsible for a lack of conformity that appears within two years of delivery. You can ask for a free repair or replacement, a lower price or the termination of the contract, under the conditions set by law. If the defect appears within the first 30 days of delivery, you can choose right away between a replacement, a lower price and termination.

We pay the postage for a justified complaint. The original packaging is not required for a complaint.

## Disputes

If you are not satisfied with our answer to a complaint, you can also resolve the dispute out of court, before a body for out-of-court resolution of consumer disputes. The list of these bodies is kept by the ministry responsible for consumer protection. You can also go to the competent court.

## Your data

For an order we need your name, email and phone number, and for delivery also your address. We use them to prepare and deliver the order, to send you the confirmation and the shipment number, to arrange a pickup and to handle a return or a complaint. We give the delivery details to the service that carries the package.

At the start of checkout you enter your email. We check whether it has been used for an order before and, if so, fill in the name and the address from the previous order. You always enter the phone number again. You can correct everything before you send the order.

The contents of the cart are kept in your browser.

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
