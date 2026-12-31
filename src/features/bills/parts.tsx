/** Small pieces shared by the bill screens. */
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';
import { CircleAlert, TriangleAlert } from 'lucide-react';
import { ME, type BillPerson } from '../../domain/bill';
import { MINUS, satangToInput } from '../../domain/money';
import { useFormat } from '../../i18n/format';
import { cn } from '../../components/cn';
import { controlClass } from '../../components/FormControls';
import ui from '../../components/ui.module.css';
import { initials, parseNumber, type NumberKind } from './model';
import s from './bills.module.css';

export function useBillFormat() {
  const { t } = useTranslation();
  const f = useFormat();
  return {
    ...f,
    /** "1,250.00" or "−1,250.00" */
    amount: (satang: number) => (satang < 0 ? MINUS : '') + f.money(satang),
    person: (p: BillPerson | undefined) => (!p ? '' : p.id === ME ? t('bills.me') : p.name),
  };
}

const COLORS = ['teal', 'amber', 'olive', 'blue', 'berry', 'violet', 'neutral'] as const;

/** Colour helps scanning; the name is always written next to it. */
export function personColor(people: BillPerson[], id: string): string {
  if (id === ME) return 'primary';
  const index = people.filter((p) => p.id !== ME).findIndex((p) => p.id === id);
  return index < 0 ? 'neutral' : COLORS[index % COLORS.length]!;
}

export function Avatar({ name, color, small }: { name: string; color: string; small?: boolean }) {
  return (
    <span className={cn(s.avatar, small && s.avatarSmall)} data-color={color} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function Warning({ children }: { children: ReactNode }) {
  return (
    <p className={s.warning}>
      <TriangleAlert size={18} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string; name?: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className={s.segmented} role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          aria-label={o.name}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Fields report here while their text cannot be used, so the next step stays closed. */
export const InvalidFields = createContext<(id: string, invalid: boolean) => void>(() => {});

/** Plain text while the field is being edited (no separators), so typing never fights a format. */
function editText(value: number | null, kind: NumberKind): string {
  if (value === null) return '';
  if (kind === 'count') return String(value);
  if (kind === 'percent') return String(value / 100);
  return (value < 0 ? MINUS : '') + satangToInput(Math.abs(value));
}

/**
 * Number field that keeps exactly what was typed until the field is left (BUG-046). `onChange`
 * gets null for an empty text. For an unusable one the error is written below and `onChange` gets
 * the number from before the typing, never the first digits of it (BUG-069).
 */
export function NumberInput({
  id,
  kind,
  value,
  onChange,
  label,
  onEnter,
  signLabel,
  required,
  className,
}: {
  id: string;
  kind: NumberKind;
  value: number | null;
  onChange: (value: number | null) => void;
  /** Visible label; leave out when a <label> elsewhere points at `id`. */
  label?: string;
  onEnter?: () => void;
  /** Adds a +/− button: phone number pads have no minus key. */
  signLabel?: string;
  /** Never empty or 0: such a text is not sent on, and the last number comes back on leaving. */
  required?: boolean;
  className?: string;
}) {
  const { t } = useTranslation();
  const { amount } = useBillFormat();
  const report = useContext(InvalidFields);
  const own = useRef<HTMLInputElement>(null);
  const shown = (v: number | null) =>
    v === null || kind === 'count' || kind === 'percent' ? editText(v, kind) : amount(v);
  const [text, setText] = useState(() => shown(value));
  const [known, setKnown] = useState(value);
  const [focused, setFocused] = useState(false);
  /** The number before this round of typing. */
  const [start, setStart] = useState(value);
  if (value !== known) {
    // Changed from outside (undo, "use as rounding"), not by typing here.
    setKnown(value);
    setStart(value);
    setText(focused ? editText(value, kind) : shown(value));
  }
  const parsed = parseNumber(text, kind);
  const error = parsed.ok
    ? null
    : parsed.error === 'percentMax'
      ? t('bills.percentMax')
      : parsed.error === 'countInvalid'
        ? t('bills.countInvalid')
        : t(`validation.${parsed.error}`);
  const invalid = !!error;

  useEffect(() => {
    report(id, invalid);
    return () => report(id, false);
  }, [report, id, invalid]);

  // Select on focus, before any key can arrive, so typing replaces the old number.
  useLayoutEffect(() => {
    if (focused && own.current?.value !== MINUS) own.current?.select();
  }, [focused]);

  const change = (raw: string) => {
    setText(raw);
    const next = parseNumber(raw, kind);
    const v = next.ok && (next.value || !required) ? next.value : start;
    setKnown(v);
    if (v !== value) onChange(v);
  };

  return (
    <div className={cn(ui.field, className)}>
      {label && (
        <label className={s.fieldLabel} htmlFor={id}>
          {label}
        </label>
      )}
      <div className={s.numberRow}>
        {signLabel && (
          <button
            type="button"
            className={s.signButton}
            aria-label={signLabel}
            onClick={() => {
              if (value) return change(editText(-value, kind));
              own.current?.focus();
              change(/^[-−]/.test(text) ? '' : MINUS);
            }}
          >
            <span aria-hidden="true">+/−</span>
          </button>
        )}
        <div className={controlClass(error, null, s.numberControl)}>
          <input
            ref={own}
            id={id}
            inputMode={kind === 'count' ? 'numeric' : 'decimal'}
            autoComplete="off"
            placeholder={kind === 'money' || kind === 'signed' ? '0.00' : undefined}
            value={text}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? `${id}-msg` : undefined}
            onFocus={() => {
              if (parsed.ok && parsed.value !== null) setText(editText(parsed.value, kind));
              setStart(value);
              setFocused(true);
            }}
            onBlur={() => {
              setFocused(false);
              if (parsed.ok) setText(shown(required ? parsed.value || value : parsed.value));
            }}
            onChange={(e) => change(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && onEnter && !e.nativeEvent.isComposing) {
                e.preventDefault();
                onEnter();
              }
            }}
          />
        </div>
      </div>
      {error && (
        <p className={ui.error} id={`${id}-msg`} role="alert">
          <CircleAlert size={16} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
