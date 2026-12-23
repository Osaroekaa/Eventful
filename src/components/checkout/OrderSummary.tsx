import { formatEventDate, formatNaira, formatPrice, formatVenue } from '@/lib/format';

export type SummaryLine = { name: string; unitPrice: number; quantity: number };

type Props = {
  title: string;
  startsAt: string;
  venue: string;
  city: string;
  lines: SummaryLine[];
  subtotal: number;
  fee: number;
  total: number;
};

// Present event details, selected ticket lines, fees, and the final amount to pay.
export function OrderSummary({ title, startsAt, venue, city, lines, subtotal, fee, total }: Props) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4">
      {/* Show where and when the order is for. */}
      <div>
        <h2 className="font-bold">{title}</h2>
        <p className="text-sm text-slate-600">{formatEventDate(startsAt)}</p>
        <p className="text-sm text-slate-600">{formatVenue(venue, city)}</p>
      </div>
      {/* List each ticket amount and show subtotal and fee only for paid orders. */}
      <dl className="flex flex-col gap-2 border-t border-slate-200 pt-3 text-sm">
        {lines.map((line) => (
          <div key={line.name} className="flex justify-between">
            <dt>{line.name} × {line.quantity}</dt>
            <dd>{formatPrice(line.unitPrice * line.quantity)}</dd>
          </div>
        ))}
        {subtotal > 0 && (
          <>
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatNaira(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Service fee (3%)</dt><dd>{formatNaira(fee)}</dd></div>
          </>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
    </section>
  );
}