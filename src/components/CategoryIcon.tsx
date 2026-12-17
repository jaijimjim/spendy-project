import {
  BriefcaseBusiness,
  Bus,
  CircleEllipsis,
  Clapperboard,
  GraduationCap,
  HandHeart,
  HeartPulse,
  House,
  Luggage,
  PiggyBank,
  ReceiptText,
  ShoppingBag,
  Soup,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryId } from '../domain/types';
import s from './ui.module.css';
import { cn } from './cn';

/**
 * Category identity = icon + name, never colour alone (design-system §5.1).
 * OMX-058 AC8 (audit OMX-059 §5): Soup (Thai noodle bowl), UserRound (transfer to a person),
 * HandHeart (donation), Luggage (travel — not Plane, which reads as everyday transport),
 * CircleEllipsis ("…other").
 */
export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  food: Soup,
  transport: Bus,
  shopping: ShoppingBag,
  bills: ReceiptText,
  housing: House,
  health: HeartPulse,
  entertainment: Clapperboard,
  education: GraduationCap,
  transfer: UserRound,
  donation: HandHeart,
  travel: Luggage,
  other: CircleEllipsis,
  salary: BriefcaseBusiness,
  other_income: PiggyBank,
};

export type CategoryGroup =
  'amber' | 'blue' | 'olive' | 'teal' | 'berry' | 'violet' | 'neutral' | 'income';

/**
 * OMX-058 AC8 / audit §4.3: 12 categories share 6 colour-blind-aware tint groups (+ neutral,
 * income) — related categories look alike on purpose; the icon + name tell them apart.
 */
export const CATEGORY_GROUP: Record<CategoryId, CategoryGroup> = {
  food: 'amber',
  shopping: 'amber',
  transport: 'blue',
  travel: 'blue',
  housing: 'olive',
  bills: 'olive',
  health: 'teal',
  education: 'teal',
  transfer: 'berry',
  donation: 'berry',
  entertainment: 'violet',
  other: 'neutral',
  salary: 'income',
  other_income: 'income',
};

export function CategoryChip({ id, size = 'md' }: { id: CategoryId; size?: 'md' | 'sm' }) {
  const Icon = CATEGORY_ICONS[id] ?? CircleEllipsis;
  return (
    <span
      className={cn(s.catChip, size === 'sm' && s.catChipSm)}
      data-group={CATEGORY_GROUP[id] ?? 'neutral'}
      aria-hidden="true"
    >
      <Icon size={size === 'sm' ? 18 : 20} />
    </span>
  );
}
