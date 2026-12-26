import type { Review, ReviewPhoto } from "@/domain/reviews/review";
import { toScore } from "@/domain/reviews/score";
import type { Stay } from "@/domain/stays/stay";

export const SAMPLE_STAY_ID = "bagh-bahar";

export const seedStays: Stay[] = [{ id: SAMPLE_STAY_ID, name: "اقامتگاه بوم‌گردی باغ بهار" }];

const PHOTOS = {
  courtyard: { url: "/reviews/courtyard.svg", alt: "حیاط سنتی با حوض فیروزه‌ای" },
  garden: { url: "/reviews/garden.svg", alt: "باغ و حوض جلوی عمارت" },
  desert: { url: "/reviews/desert.svg", alt: "کمپ شبانه در کویر نزدیک اقامتگاه" },
  room: { url: "/reviews/room.svg", alt: "اتاق سنتی با پنجره ارسی" },
  breakfast: { url: "/reviews/breakfast.svg", alt: "سفره صبحانه محلی" },
} satisfies Record<string, ReviewPhoto>;

type PhotoKey = keyof typeof PHOTOS;

interface Row {
  id: string;
  name: string;
  date: string;
  scores: [number, number, number, number];
  verified: boolean;
  helpful: number;
  tags: string[];
  photos?: PhotoKey[];
  body: string;
  reply?: { date: string; body: string };
}

const rows: Row[] = [
  {
    id: "r-1001",
    name: "علیرضا محمدی",
    date: "2026-12-17",
    scores: [5, 5, 5, 5],
    verified: true,
    helpful: 18,
    tags: ["مناسب خانواده", "برخورد میزبان", "محل مناسب"],
    photos: ["courtyard", "garden", "desert"],
    body: "اقامتگاه از نظر نظافت و برخورد میزبان واقعاً عالی بود. فضای حیاط و استخر کاملاً تمیز و مطابق تصاویر سایت بود. دسترسی خوبی به مراکز خرید داشت و قطعاً در سفرهای بعدی دوباره همین‌جا را انتخاب می‌کنیم.",
    reply: {
      date: "2026-12-18",
      body: "علیرضای عزیز، از مهمان‌نوازی لذت بردیم. سفر بعدی منتظر شما و خانواده هستیم.",
    },
  },
  {
    id: "r-1002",
    name: "سارا رضایی",
    date: "2026-11-10",
    scores: [5, 5, 5, 4],
    verified: true,
    helpful: 14,
    tags: ["مناسب خانواده", "برخورد میزبان", "محل مناسب"],
    body: "صبح زود به محل رسیدیم و همه‌چیز آماده تحویل بود. راهنماها خوش‌برخورد بودند و با حوصله درباره جاذبه‌های اطراف توضیح می‌دادند. برای سفر خانوادگی کاملاً امن و راحت است.",
  },
  {
    id: "r-1003",
    name: "محمد حسینی",
    date: "2026-10-04",
    scores: [5, 4, 5, 4],
    verified: true,
    helpful: 9,
    tags: ["آرامش محیط", "برگزاری منظم", "صبحانه باکیفیت"],
    body: "تنوع صبحانه محلی و کیفیت چای عصرانه فوق‌العاده بود. اتاق‌ها عایق صدای خوبی داشتند و با وجود پر بودن ظرفیت اقامتگاه، محیط کاملاً آرام و دلپذیر بود.",
  },
  {
    id: "r-1004",
    name: "نگار کاظمی",
    date: "2026-12-22",
    scores: [5, 5, 5, 5],
    verified: true,
    helpful: 6,
    tags: ["مناسب زوج‌ها", "آرامش محیط"],
    photos: ["room"],
    body: "برای سالگرد ازدواجمان آمده بودیم و میزبان بی‌آنکه بگوییم، اتاق را با گل محمدی تزئین کرده بود. پنجره‌های ارسی صبح‌ها نور قشنگی به اتاق می‌دادند.",
  },
  {
    id: "r-1005",
    name: "حامد شریفی",
    date: "2026-12-12",
    scores: [5, 5, 4, 3],
    verified: true,
    helpful: 5,
    tags: ["برخورد میزبان", "تمیزی"],
    body: "همه‌چیز تمیز و مرتب بود و میزبان خیلی محترم. فقط قیمت شب‌های آخر هفته نسبت به امکانات کمی بالاست. اگر وسط هفته بروید، ارزشش را دارد.",
    reply: {
      date: "2026-12-13",
      body: "ممنون از نظر منصفانه‌تان. برای اقامت‌های وسط هفته تخفیف ۱۵ درصدی در نظر گرفته‌ایم.",
    },
  },
  {
    id: "r-1006",
    name: "مریم احمدی",
    date: "2026-12-08",
    scores: [5, 5, 5, 5],
    verified: true,
    helpful: 8,
    tags: ["صبحانه باکیفیت", "مناسب خانواده"],
    photos: ["breakfast"],
    body: "مربای بهارنارنج و نان تازه‌ای که هر صبح می‌پختند را هیچ‌وقت فراموش نمی‌کنیم. بچه‌ها از بازی در حیاط سیر نمی‌شدند.",
  },
  {
    id: "r-1008",
    name: "فاطمه موسوی",
    date: "2026-11-29",
    scores: [5, 4, 4, 4],
    verified: true,
    helpful: 3,
    tags: ["آرامش محیط"],
    body: "فضای اقامتگاه بسیار دلنشین است، اما تحویل اتاق حدود یک ساعت دیرتر از زمان اعلام‌شده انجام شد. در عوض چای و شیرینی پذیرایی کردند که جبران کرد.",
    reply: {
      date: "2026-11-30",
      body: "از صبوری شما سپاسگزاریم. آن روز گروه قبلی دیر تخلیه کردند و برنامه تحویل را دقیق‌تر کرده‌ایم.",
    },
  },
  {
    id: "r-1009",
    name: "امیر قاسمی",
    date: "2026-11-24",
    scores: [5, 5, 5, 5],
    verified: true,
    helpful: 7,
    tags: ["حیاط دلباز", "برخورد میزبان"],
    photos: ["courtyard", "garden"],
    body: "حیاط با درخت‌های نارنج و صدای آب حوض، حال آدم را عوض می‌کند. آقای میزبان شب آخر برایمان از تاریخچه خانه گفت که تجربه جالبی بود.",
  },
  {
    id: "r-1010",
    name: "زهرا کریمی",
    date: "2026-11-18",
    scores: [5, 5, 5, 4],
    verified: true,
    helpful: 4,
    tags: ["تمیزی", "مناسب خانواده"],
    body: "ملحفه‌ها و حوله‌ها کاملاً تمیز و خوشبو بودند. سرویس بهداشتی داخل اتاق بود که با بچه کوچک خیلی کمک کرد.",
  },
  {
    id: "r-1012",
    name: "الهام جعفری",
    date: "2026-11-05",
    scores: [5, 5, 5, 5],
    verified: true,
    helpful: 5,
    tags: ["برگزاری منظم", "برخورد میزبان"],
    body: "تور شبانه کویر که اقامتگاه برگزار می‌کرد دقیق و سر وقت بود. راهنما آسمان شب را با حوصله معرفی کرد و شام محلی هم خوشمزه بود.",
    photos: ["desert"],
  },
  {
    id: "r-1016",
    name: "نرگس طاهری",
    date: "2026-10-15",
    scores: [5, 5, 5, 5],
    verified: true,
    helpful: 6,
    tags: ["صبحانه باکیفیت", "تمیزی"],
    photos: ["breakfast"],
    body: "صبحانه کامل و متنوع بود: پنیر محلی، کره، عسل، تخم‌مرغ و چند نوع مربا. سالن صبحانه هم بسیار تمیز بود.",
  },
  {
    id: "r-1019",
    name: "سعید عباسی",
    date: "2026-09-22",
    scores: [4, 3, 3, 3],
    verified: true,
    helpful: 2,
    tags: [],
    body: "اتاق تمیز بود اما سروصدای مهمان‌های اتاق کناری تا دیروقت ادامه داشت. زمان صبحانه هم کوتاه بود و ما که دیرتر رسیدیم چیز زیادی نماند.",
    reply: {
      date: "2026-09-23",
      body: "ممنون از بازخوردتان. ساعت سکوت شبانه را در اتاق‌ها اعلام کرده‌ایم و صبحانه حالا تا ساعت ۱۰:۳۰ سرو می‌شود.",
    },
  },
  {
    id: "r-1027",
    name: "یاسر کامرانی",
    date: "2026-07-24",
    scores: [4, 4, 4, 5],
    verified: false,
    helpful: 0,
    tags: ["ارزش خرید"],
    body: "با این قیمت انتظار چنین کیفیتی را نداشتیم. اتاق ساده ولی تمیز بود. خنکی بادگیر در تابستان واقعاً حس می‌شد.",
  },
  {
    id: "r-1037",
    name: "امید فلاحی",
    date: "2026-04-18",
    scores: [4, 5, 3, 5],
    verified: true,
    helpful: 0,
    tags: ["ارزش خرید"],
    body: "در ایام نوروز با قیمت مناسبی رزرو کردیم. مسیر رسیدن از جاده اصلی خاکی است و با ماشین سواری کمی سخت بود.",
  },
  {
    id: "r-1039",
    name: "سهیل اصفهانی",
    date: "2026-03-28",
    scores: [5, 5, 5, 4],
    verified: true,
    helpful: 1,
    tags: ["آرامش محیط"],
    body: "نوروز اینجا بودیم و سفره هفت‌سین حیاط حس خیلی خوبی داشت. با وجود شلوغی تعطیلات همه‌چیز منظم بود.",
  },
];

const atNoonInTehran = (date: string) => new Date(`${date}T08:30:00Z`);

export const seedReviews: Review[] = rows.map((row) => {
  const [quality, punctuality, location, value] = row.scores.map(toScore);
  return {
    id: row.id,
    stayId: SAMPLE_STAY_ID,
    author: { name: row.name, avatarUrl: null },
    createdAt: atNoonInTehran(row.date),
    scores: { quality, punctuality, location, value },
    body: row.body,
    tags: row.tags,
    photos: (row.photos ?? []).map((key) => PHOTOS[key]),
    verifiedStay: row.verified,
    hostReply: row.reply ? { body: row.reply.body, createdAt: atNoonInTehran(row.reply.date) } : null,
    helpfulCount: row.helpful,
  };
});
