// Site-wide constants

import type { NavLink, SocialLink, ProgramCard } from '@/types';

export const SITE_CONFIG = {
  name: 'Mađioničar Bojan',
  tagline: 'Magija bebo',
  description: 'Profesionalni mađioničar za dečije rođendane, korporativne proslave i sve vrste događaja',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://madjionicarbojan.com',
  email: 'bojanmadjionicar97@gmail.com',
  phone: '+381669544834',
  phoneDisplay: '066/954-4834',
  author: 'Bojan Bogdanović',
  locale: 'sr_RS',
  language: 'sr',
} as const;

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Početna' },
  { href: '/about', label: 'O meni' },
  { href: '/gallery', label: 'Galerija' },
  { href: '/contact', label: 'Kontakt' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://www.youtube.com/c/Bojanmagic/',
    icon: 'fab fa-youtube',
    label: 'YouTube',
  },
  {
    href: 'https://www.instagram.com/bokac_97',
    icon: 'fab fa-instagram',
    label: 'Instagram',
  },
  {
    href: 'https://www.facebook.com/madjionicarbojan',
    icon: 'fab fa-facebook',
    label: 'Facebook',
  },
  {
    href: 'https://www.tiktok.com/@bokac_97',
    icon: 'fab fa-tiktok',
    label: 'TikTok',
  },
];

export const PROGRAMS: ProgramCard[] = [
  {
    image: '/img/dr.jpg',
    title: 'Dečiji rođendani',
    description:
      'Deca su omiljena publika svakog mađioničara. Posle više hiljada nastupa na dečijim rođendanima, mađioničar Bojan vam garantuje dobru zabavu sa puno smeha i magije.',
  },
  {
    image: '/img/promo2.JPG',
    title: 'Promocije',
    description:
      'Neverovatan je efekat ukoliko na promociji vašeg brenda ili proizvoda dodate malo magije.',
  },
  {
    image: '/img/tv.jpeg',
    title: 'TV Emisije',
    description:
      'Pored velikog broja gostovanja u različitim televizijskim emisijama, širu popularanost Bojan je stekao u TV emisiji „Amig Show"',
  },
];

export const HERO_IMAGES = [
  '/img/1.jpg',
  '/img/2.jpg',
  '/img/3.jpg',
  '/img/4.jpg',
  '/img/5.jpg',
  '/img/6.jpg',
  '/img/7.jpg',
];

export const GALLERY_IMAGES = [
  { src: '/img/1.jpg', alt: 'Mađioničarski nastup' },
  { src: '/img/2.jpg', alt: 'Dečiji rođendan' },
  { src: '/img/3.jpg', alt: 'Magija sa kartama' },
  { src: '/img/4.jpg', alt: 'Korporativni događaj' },
  { src: '/img/5.jpg', alt: 'TV nastup' },
  { src: '/img/6.jpg', alt: 'Promocija brenda' },
  { src: '/img/7.jpg', alt: 'Nastup uživo' },
];

export const PROMO_VIDEO_ID = 'jJHG2DDPXWQ';

export const VIDEO_GALLERY = [
  {
    id: 'jJHG2DDPXWQ',
    title: 'Promo Video - Mađioničar Bojan',
    embedUrl: 'https://www.youtube.com/embed/jJHG2DDPXWQ',
  },
  {
    id: 'jJHG2DDPXWQ',
    title: 'Nastup na rođendanu',
    embedUrl: 'https://www.youtube.com/embed/jJHG2DDPXWQ',
  },
  {
    id: 'jJHG2DDPXWQ',
    title: 'TV Emisija Amig Show',
    embedUrl: 'https://www.youtube.com/embed/jJHG2DDPXWQ',
  },
  {
    id: 'jJHG2DDPXWQ',
    title: 'Korporativni događaj',
    embedUrl: 'https://www.youtube.com/embed/jJHG2DDPXWQ',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Kakve vrste nastupa nudite?',
    answer:
      'Nudimo nastupe za dečije rođendane, korporativne događaje, promocije brendova, TV emisije i sve vrste privatnih proslava.',
  },
  {
    question: 'Koliko traje predstava?',
    answer:
      'Standardna predstava traje između 30 i 60 minuta, ali možemo prilagoditi trajanje prema vašim potrebama i tipu događaja.',
  },
  {
    question: 'Da li radite nastupe van Beograda?',
    answer:
      'Da, nastupamo širom Srbije i regiona. Za nastupe van Beograda molimo vas da nas kontaktirate za dodatne informacije.',
  },
  {
    question: 'Koliko unapred treba rezervisati termin?',
    answer:
      'Preporučujemo rezervaciju najmanje 2-3 nedelje unapred, posebno za vikende i praznike kada je velika potražnja.',
  },
  {
    question: 'Šta je potrebno obezbediti za nastup?',
    answer:
      'Mi donosimo svu potrebnu opremu za nastup. Potreban nam je samo prostor sa dovoljno svetla i mesta za decu/publiku.',
  },
];

export const BIOGRAPHY_TEXT = `Bojan je rođen 1997. godine u Lazarevcu. Interesovanje za mađioničarstvo pokazao je još u svojoj 10. godini kada je prvi put prisustvovao mađioničarskom nastupu. Nedugo zatim, interesovanje je preraslo u ljubav, a ljubav u poziv, kada je počeo da nastupa po dečijim rođendanima.

Paralelno sa tim, Bojan je nastavio da radi na učenju i usavršavanju da bi ubrzo stekao nova znanja i veštine, kao i prvu mađioničarsku licencu.

Ubrzo zatim usledili su i mnogobrojni kongresi i domaća i međunarodna takmičenja i priznanja, kao što je samit u Bugarskoj 2017. godine, gde je Bojan osvojio 4. mesto sa tačkom sa kanapima i cigaretama. Pred kamerama se prvi put pojavio i postao poznat široj javnosti u takmičenju "Pinkove zvezde", zatim i u "Amig show-u", a bio je gost i u spotu Teodore Džehverović za pesmu "Gasolina".

Danas iza sebe ima veliki broj uspešno realizovanih nastupa, humanitarnog i privatnog tipa, za decu i odrasle, pojedince, javne ustanove i korporacije, u zemlji i inostranstvu.`;

export const FOOTER_TEXT =
  'Magija je svuda oko nas. Ona je tajanstvena, neobjašnjiva i neuhvatljiva. Zbog toga nekada ne uspevamo da je vidimo, ali je možda baš zbog toga svi volimo i svi u njoj uživamo.';

export const CONTACT_BANNER_TEXT = 'Želiš da tvoja proslava bude nezaboravna?';

export const CONTACT_BANNER_SUBTEXT =
  'Pošalji poruku i reci mi datum, mesto i uzrast dece — javljam se brzo sa predlogom programa i slobodnim terminima.';

export const HERO_DESCRIPTION =
  'Zovem se Bojan Bogdanović. Možete me kontaktirati za dečije rođendane, korporativne proslave i sve ostale vrste proslava.';

export const PROGRAMS_INTRO =
  'Dozvolite mi da vam pomognem da zajedno otkrijemo magiju, kako bi magija postala deo vaših najbitnijih životnih događaja, a oni postali nezaboravni. Jer zapamtite, život je mnogo lepši kada mu se doda malo magije!';
