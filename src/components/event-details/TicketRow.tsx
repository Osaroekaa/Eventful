import { QuantityStepper } from '@/components/event-details/QuantityStepper';
import { getMaxQuantity } from '@/lib/availability';
import { formatPrice } from '@/lib/format';
import type { TicketType } from '@/types';

type Props = {
  ticket: TicketType;
  remaining: number;
  quantity: number;
  onChange: (quantity: number) => void;
};

// Show one ticket type, its remaining stock, and either a sold-out label or quantity controls.
export function TicketRow({ ticket, remaining, quantity, onChange }: Props) {
  const soldOut = remaining === 0;

  return (
    <li className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${soldOut ? 'border-slate-200 bg-slate-100 text-slate-600' : 'border-slate-200 bg-white'}`}>
      <div>
        <p className="font-bold">{ticket.name}</p>
        <p className="text-sm text-slate-600">
          {formatPrice(ticket.price)}
          {!soldOut && ` · ${remaining} left`}
        </p>
      </div>
      {soldOut ? (
        <span className="rounded-md border border-slate-400 bg-white px-2 py-1 text-xs font-bold">Sold out</span>
      ) : (
        <QuantityStepper label={ticket.name} value={quantity} max={getMaxQuantity(remaining)} onChange={onChange} />
      )}
    </li>
  );
}