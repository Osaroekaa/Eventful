type Props = {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
};

const button =
  'h-11 w-11 rounded-lg border border-slate-400 bg-white text-xl text-[#14213D] hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700';

// Let the buyer increase or decrease a ticket quantity without going below zero or above stock.
export function QuantityStepper({ label, value, max, onChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      <button type="button" aria-label={`Fewer ${label} tickets`} className={button} disabled={value <= 0} onClick={() => onChange(value - 1)}>
        −
      </button>
      <span aria-live="polite" className="w-6 text-center font-bold">{value}</span>
      <button type="button" aria-label={`More ${label} tickets`} className={button} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
