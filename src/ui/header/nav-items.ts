// Only the reviews page exists in this sample, so the header links set prefetch={false}:
// prefetching a page that does not exist would log a 404 in the console for every link.
export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "بلیط",
    children: [
      { label: "پرواز داخلی", href: "/flights/domestic" },
      { label: "پرواز خارجی", href: "/flights/international" },
      { label: "قطار", href: "/trains" },
      { label: "اتوبوس", href: "/buses" },
    ],
  },
  {
    label: "اقامت",
    children: [
      { label: "هتل", href: "/hotels" },
      { label: "اقامتگاه بوم‌گردی", href: "/stays" },
      { label: "ویلا و سوئیت", href: "/villas" },
    ],
  },
  {
    label: "تور",
    children: [
      { label: "تور داخلی", href: "/tours/domestic" },
      { label: "تور خارجی", href: "/tours/international" },
    ],
  },
  {
    label: "رویداد",
    children: [
      { label: "کنسرت", href: "/events/concerts" },
      { label: "تئاتر", href: "/events/theatre" },
      { label: "جشنواره", href: "/events/festivals" },
    ],
  },
  {
    label: "رنت",
    children: [
      { label: "اجاره خودرو", href: "/rent/cars" },
      { label: "تجهیزات سفر", href: "/rent/gear" },
    ],
  },
  { label: "کار داوطلبانه", href: "/volunteering" },
  { label: "پنل میزبانی", href: "/host" },
  {
    label: "بیشتر",
    children: [
      { label: "مجله سفر", href: "/blog" },
      { label: "درباره ما", href: "/about" },
      { label: "تماس با ما", href: "/contact" },
    ],
  },
  { label: "پشتیبانی آنلاین", href: "/support" },
  { label: "سفرهای من", href: "/trips" },
];
