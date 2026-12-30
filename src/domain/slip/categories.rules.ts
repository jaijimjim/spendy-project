/**
 * Category keyword rules — the SINGLE data file for the rule engine (R6, OMX-010 AC8).
 * To add a keyword: append it to the right category and add a row to
 * `categorize.test.ts` (table-driven). Nothing else needs to change.
 *
 * Matching (see keywords.ts): case-/space-insensitive; English keywords use word boundaries.
 * Precedence (categorize.ts, OMX-050a): payee > payeeExtra (2nd biller line) > memo > person >
 * whole text (strong keywords) > weak tier `TX_PHRASES` (only when no payee was found) > other;
 * inside one field the longest keyword wins, then `priority`.
 */
import type { ExpenseCategoryId } from '../types';

export interface CategoryRule {
  category: Exclude<ExpenseCategoryId, 'other' | 'transfer'>;
  /** Higher wins remaining ties (AC2 step 3). */
  priority: number;
  keywords: readonly string[];
  /**
   * OMX-050b: keywords (also listed in `keywords`) that may match after OCR-confusable folding
   * (`fold()` in keywords.ts). Each must fold to ≥ 5 characters (AC3, R6).
   */
  fuzzy?: readonly string[];
  /**
   * BUG-017: broad venue names (malls / department stores host restaurants, parking, …). A match
   * on these is capped at Medium so Review highlights it; a more specific keyword still wins.
   */
  broad?: readonly string[];
  /**
   * OMX-058 AC4: short Thai keywords that are also the start of unrelated words, e.g. "วัด"
   * (temple) vs "วัดผล" (to measure). They match only at the start of a word — field start, after
   * a space or "(" — and never when followed by one of `notBefore`. Not listed in `keywords`.
   */
  anchored?: readonly AnchoredKeyword[];
  /**
   * BUG-039: keywords (also listed in `keywords`) that are the start of an unrelated longer word,
   * e.g. "ทัวร์" vs "ทัวร์นาเมนต์". Value = regex source of what must not follow. Exact match only:
   * do not list such a keyword in `fuzzy`.
   */
  notFollowedBy?: Readonly<Record<string, string>>;
}

export interface AnchoredKeyword {
  keyword: string;
  notBefore: readonly string[];
}

export const CATEGORY_RULES: readonly CategoryRule[] = [
  {
    category: 'food',
    priority: 50,
    keywords: [
      'ร้านอาหาร',
      // BUG-039: longer than "โรงแรม", so a hotel's dining room is food
      'ห้องอาหาร',
      'อาหาร',
      'ข้าว',
      'ก๋วยเตี๋ยว',
      // OMX-050a AC10b: OCR often drops the tone mark on "เตี๋ยว"
      'ก๋วยเตียว',
      'ลูกชิ้น',
      // OMX-050a AC4 (grooming): shop names are often the dish — not "ครัว" (R5)
      'ไก่ย่าง',
      'ไก่ทอด',
      'หมูปิ้ง',
      'ข้าวมันไก่',
      'ข้าวขาหมู',
      'ก๋วยจั๊บ',
      'ราดหน้า',
      'ผัดไทย',
      'ร้านข้าว',
      'ShopeeFood',
      'กาแฟ',
      'ชานม',
      'หมูกระทะ',
      'ชาบู',
      'ส้มตำ',
      'ร้านกาแฟ',
      'cafe',
      'café',
      'coffee',
      'Starbucks',
      'Café Amazon',
      'Cafe Amazon',
      'GrabFood',
      'Grab Food',
      'LINE MAN',
      'LINEMAN',
      'foodpanda',
      'Robinhood',
      '7-Eleven',
      '7-11',
      'เซเว่น',
      'KFC',
      "McDonald's",
      'MK',
      'Swensen',
      'Central Food Hall',
      'Food',
      'restaurant',
      'bakery',
    ],
  },
  {
    category: 'transport',
    priority: 40,
    keywords: [
      'BTS',
      'MRT',
      'Grab',
      'Bolt',
      'taxi',
      'แท็กซี่',
      'วินมอเตอร์ไซค์',
      'ทางด่วน',
      'Easy Pass',
      'M-Flow',
      'ปตท',
      'PTT',
      'PTT Station',
      'Shell',
      'Bangchak',
      'บางจาก',
      'Caltex',
      'น้ำมัน',
      'รถไฟ',
      'SRT',
      'Airport Rail Link',
      'ขนส่ง',
      'ที่จอดรถ',
      'parking',
      // OMX-050b AC8 (BUG-014): Rabbit card top-ups (บริษัท บางกอก สมาร์ทการ์ด ซิสเทม จำกัด)
      'Rabbit',
      'แรบบิท',
      'บางกอก สมาร์ทการ์ด',
      'Bangkok Smart Card',
      'สมาร์ทการ์ด ซิสเทม',
      'สมาร์ทการ์ด ซิสแทม',
      'สมาร์ทการ์ด ซัสเทม',
    ],
    fuzzy: ['แรบบิท', 'บางกอก สมาร์ทการ์ด', 'สมาร์ทการ์ด ซิสเทม'],
  },
  {
    category: 'shopping',
    priority: 30,
    keywords: [
      'Shopee',
      'ShopeePay',
      'Shopee Pay',
      'ช้อปปี้',
      'ช้อปปี้เพย์',
      'Lazada',
      'LazPay',
      'ลาซาด้า',
      'ลาซาดา',
      'ลาซาด้าเพย์',
      'บลูเพย์',
      'Central',
      'Big C',
      "Lotus's",
      'Lotus',
      'Tops',
      'Makro',
      'Uniqlo',
      'IKEA',
      'HomePro',
      'Watsons Store',
      'Power Buy',
      'Robinson',
      'The Mall',
      'Siam Paragon',
      'เสื้อผ้า',
      'ห้างสรรพสินค้า',
      'ซูเปอร์มาร์เก็ต',
      'TikTok Shop',
      // generic goods words (memo / shop name), BUG-018 re-test — not shop names
      'กางเกง',
      'เสื้อ',
      'รองเท้า',
    ],
    broad: ['Central', 'Siam Paragon', 'The Mall', 'Robinson', 'ห้างสรรพสินค้า'],
    // OMX-050b AC1/AC2: OCR garbles the Thai names ("บลูเพย-ลาชาดาเพย", "ชอปปี")
    fuzzy: [
      'Shopee',
      'ShopeePay',
      'ช้อปปี้',
      'ช้อปปี้เพย์',
      'Lazada',
      'LazPay',
      'ลาซาด้า',
      'ลาซาด้าเพย์',
      'บลูเพย์',
    ],
  },
  {
    category: 'bills',
    priority: 60,
    keywords: [
      'การไฟฟ้า',
      'การไฟฟ้านครหลวง',
      'การไฟฟ้าส่วนภูมิภาค',
      'ค่าไฟ',
      'MEA',
      'PEA',
      'การประปา',
      'การประปานครหลวง',
      'ค่าน้ำ',
      'MWA',
      'PWA',
      'AIS',
      'TrueMove',
      'True Move H',
      'TrueOnline',
      'dtac',
      '3BB',
      'internet',
      'อินเทอร์เน็ต',
      'ค่าโทรศัพท์',
      'บัตรเครดิต',
      'credit card',
      'ประกัน',
      'insurance',
    ],
  },
  {
    category: 'housing',
    priority: 55,
    keywords: [
      'ค่าเช่า',
      'ค่าห้อง',
      'หอพัก',
      'คอนโด',
      'ค่าส่วนกลาง',
      'นิติบุคคล',
      'apartment',
      'rent',
      'condo',
      'dormitory',
      'อพาร์ทเมนท์',
      // generic home services (memo / shop name), BUG-018 re-test — not shop names
      'ล้างแอร์',
      'ซ่อมแอร์',
      'ช่างแอร์',
      'ติดตั้งแอร์',
      'ซ่อมบ้าน',
      'ช่างประปา',
      'ช่างไฟ',
    ],
  },
  {
    category: 'health',
    priority: 45,
    keywords: [
      'โรงพยาบาล',
      'รพ.',
      'คลินิก',
      'ร้านยา',
      'เภสัช',
      'pharmacy',
      'Boots',
      'Watsons',
      'dental',
      'ทันตกรรม',
      'fitness',
      'ฟิตเนส',
      'hospital',
      'clinic',
      'Fascino',
    ],
  },
  {
    category: 'entertainment',
    priority: 35,
    keywords: [
      'Netflix',
      'Spotify',
      'YouTube',
      'Disney+',
      'Major',
      'Major Cineplex',
      'SF Cinema',
      'เกม',
      'Steam',
      'PlayStation',
      'คอนเสิร์ต',
      'concert',
      'cinema',
      'ภาพยนตร์',
      'Joox',
      'TrueID',
    ],
  },
  {
    category: 'education',
    priority: 40,
    keywords: [
      'โรงเรียน',
      'มหาวิทยาลัย',
      'ค่าเทอม',
      'คอร์ส',
      'course',
      'tuition',
      'หนังสือ',
      'ร้านหนังสือ',
      'school',
      'university',
      'Udemy',
      'Coursera',
      'SE-ED',
      'กวดวิชา',
    ],
  },
  // OMX-058 (FB-015, user 14 ธ.ค. 69): r10 temple donation, r14 community tourism enterprise
  {
    category: 'donation',
    priority: 52,
    keywords: [
      'บริจาค',
      'ทำบุญ',
      'มูลนิธิ',
      // K PLUS temple donation biller: "ถุงเงิน เติมบุญ (วัด…)"
      'ถุงเงิน เติมบุญ',
      'เติมบุญ',
      'Donation',
      'Foundation',
    ],
    anchored: [
      {
        keyword: 'วัด',
        // "วัด" + these = to measure / take (a size, a fever, …), not a temple
        notBefore: ['ผล', 'ขนาด', 'ตัว', 'ค่า', 'ระดับ', 'ความ', 'ไข้', 'สายตา', 'ไฟ', 'น้ำ'],
      },
    ],
    fuzzy: ['บริจาค', 'ทำบุญ', 'มูลนิธิ', 'เติมบุญ'],
  },
  {
    category: 'travel',
    priority: 42,
    keywords: [
      'ท่องเที่ยว',
      'วิสาหกิจชุมชนท่องเที่ยว',
      'ทัวร์',
      'Tour',
      'โรงแรม',
      'Hotel',
      'รีสอร์ท',
      'Resort',
      'Agoda',
      'Booking.com',
      'ที่พัก',
    ],
    notFollowedBy: {
      ทัวร์: '\\s*นาเม', // ทัวร์นาเมนต์ / ทัวร์นาเมนท์
      ที่พัก: 'ใจ(?!กลาง)|ผ่อน', // ที่พักใจ, ที่พักผ่อน — but "ที่พักใจกลางเมือง" is lodging
    },
    fuzzy: ['ท่องเที่ยว', 'วิสาหกิจชุมชนท่องเที่ยว', 'โรงแรม', 'รีสอร์ท'],
  },
];

export interface TxPhrase {
  phrase: string;
  /** category when nothing stronger is known; null = only a signal, never a category */
  category: 'bills' | null;
}

/**
 * Weak tier (OMX-050a AC2): words that describe the TRANSACTION TYPE, not the merchant. Used only
 * when no strong keyword matched anywhere AND the slip has no payee (a known merchant paid
 * through a bill flow is not a bill) → `bills` with Medium confidence (AC3).
 */
export const TX_PHRASES: readonly TxPhrase[] = [
  { phrase: 'จ่ายบิล', category: 'bills' },
  { phrase: 'ชำระบิล', category: 'bills' },
  { phrase: 'Bill Payment', category: 'bills' },
  { phrase: 'ชำระเงิน', category: null },
  { phrase: 'โอนเงิน', category: null },
  { phrase: 'Payment', category: null },
];
