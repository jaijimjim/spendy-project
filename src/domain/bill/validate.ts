import { MAX_SATANG } from '../money';
import type { BillError, BillErrorType, BillInput } from './types';

const MAX_BP = 10_000;
const MAX_QTY = 10_000;
const MAX_WEIGHT = 1_000_000;

/** Shape and range checks that do not need any calculation. */
export function validateBill(bill: BillInput): BillError[] {
  const errors: BillError[] = [];
  const fail = (type: BillErrorType, field: string) => errors.push({ type, field });
  const int = (value: number | undefined, field: string, max = MAX_SATANG, min = 0) => {
    if (value === undefined) return;
    if (!Number.isInteger(value)) fail('invalidValue', field);
    else if (value < 0 && min >= 0) fail('negativeValue', field);
    else if (value < min) fail('invalidValue', field);
    else if (value > max) fail(max === MAX_SATANG ? 'amountTooLarge' : 'invalidValue', field);
  };

  const people = new Set(bill.people);
  if (people.size !== bill.people.length) fail('duplicatePerson', 'people');
  const known = (name: string, field: string) => {
    if (!people.has(name)) fail('unknownPerson', field);
  };
  known(bill.paidBy, 'paidBy');

  bill.items.forEach((item, i) => {
    const at = `items.${i}`;
    int(item.unitPriceSatang, `${at}.unitPriceSatang`);
    int(item.qty, `${at}.qty`, MAX_QTY, 1);
    int(item.discountSatang, `${at}.discountSatang`);
    int(item.discountBp, `${at}.discountBp`, MAX_BP);
    if (item.discountSatang !== undefined && item.discountBp !== undefined)
      fail('invalidValue', `${at}.discountBp`);
    for (const [name, weight] of Object.entries(item.shares)) {
      known(name, `${at}.shares`);
      int(weight, `${at}.shares`, MAX_WEIGHT);
    }
  });
  for (const [name, satang] of Object.entries(bill.personalDiscountsSatang ?? {})) {
    known(name, 'personalDiscountsSatang');
    int(satang, 'personalDiscountsSatang');
  }
  bill.billDiscounts?.forEach((d, i) => {
    if ('percentBp' in d) int(d.percentBp, `billDiscounts.${i}`, MAX_BP);
    else int(d.satang, `billDiscounts.${i}`);
  });
  int(bill.serviceChargeBp, 'serviceChargeBp', MAX_BP);
  int(bill.vatBp, 'vatBp', MAX_BP);
  int(bill.roundingSatang, 'roundingSatang', MAX_SATANG, -MAX_SATANG);
  int(bill.printedTotalSatang, 'printedTotalSatang');
  return errors;
}
