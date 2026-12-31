/**
 * Strict checks for a saved bill (OMX-086), used for stored data and backup files.
 * The shape itself is `StoredBill` in ./stored.
 */
import { z } from 'zod';
import { isValidYmd } from '../date';
import { MAX_SATANG } from '../money';
import type { StoredBill } from './stored';

/** Ids that would reach Object.prototype when used as record keys. */
const RESERVED = new Set(Object.getOwnPropertyNames(Object.prototype));

const id = z
  .string()
  .min(1)
  .max(100)
  .refine((v) => !RESERVED.has(v), 'reserved id');
const text = z.string().max(200);
const satang = z.number().int().min(0).max(MAX_SATANG);
const bp = z.number().int().min(0).max(10_000);
const isoTime = z.string().refine((v) => !Number.isNaN(Date.parse(v)), 'invalid time');

/**
 * Person id → value. Read with Object.keys, because z.record skips a "__proto__" key and the
 * damaged entry would disappear without a word.
 */
function byPerson<T>(value: z.ZodType<T>) {
  return z.unknown().transform((input, ctx): Record<string, T> => {
    const fail = () => {
      ctx.addIssue({ code: 'custom', message: 'invalid person record' });
      return z.NEVER;
    };
    if (typeof input !== 'object' || input === null || Array.isArray(input)) return fail();
    const out: [string, T][] = [];
    for (const key of Object.keys(input)) {
      const parsed = value.safeParse((input as Record<string, unknown>)[key]);
      if (!id.safeParse(key).success || !parsed.success) return fail();
      out.push([key, parsed.data]);
    }
    return Object.fromEntries(out);
  });
}

const item = z.object({
  id,
  name: text,
  unitPriceSatang: satang.nullable(),
  qty: z.number().int().min(1).max(10_000),
  shares: byPerson(z.number().int().min(0).max(1_000_000)),
  discountSatang: satang.optional(),
  discountBp: bp.optional(),
});

const charges = z.object({
  personalDiscountsSatang: byPerson(satang).optional(),
  billDiscounts: z
    .array(z.union([z.strictObject({ satang }), z.strictObject({ percentBp: bp })]))
    .max(50)
    .optional(),
  serviceChargeBp: bp.optional(),
  serviceChargeBase: z.enum(['afterDiscount', 'beforeDiscount']).optional(),
  vatMode: z.enum(['excluded', 'included', 'none']).optional(),
  vatBp: bp.optional(),
  roundingSatang: z.number().int().min(-MAX_SATANG).max(MAX_SATANG).optional(),
  printedTotalSatang: satang.optional(),
});

export const storedBillSchema = z
  .object({
    id,
    groupId: id.nullable(),
    name: text,
    date: z.string().refine(isValidYmd, 'invalid date'),
    status: z.enum(['draft', 'confirmed']),
    wasConfirmed: z.literal(true).optional(),
    people: z.array(z.object({ id, name: text })).max(100),
    paidBy: id.nullable(),
    items: z.array(item).max(500),
    charges,
    settled: byPerson(z.object({ satang, at: isoTime })),
    createdAt: isoTime,
    updatedAt: isoTime,
  })
  .superRefine((bill, ctx) => {
    const people = new Set(bill.people.map((p) => p.id));
    const used = [
      ...(bill.paidBy === null ? [] : [bill.paidBy]),
      ...bill.items.flatMap((i) => Object.keys(i.shares)),
      ...Object.keys(bill.settled),
      ...Object.keys(bill.charges.personalDiscountsSatang ?? {}),
    ];
    if (people.size !== bill.people.length)
      ctx.addIssue({ code: 'custom', message: 'duplicate person' });
    if (used.some((p) => !people.has(p)))
      ctx.addIssue({ code: 'custom', message: 'unknown person' });
  });

export function parseStoredBill(value: unknown): StoredBill | null {
  const r = storedBillSchema.safeParse(value);
  return r.success ? (r.data as StoredBill) : null;
}
