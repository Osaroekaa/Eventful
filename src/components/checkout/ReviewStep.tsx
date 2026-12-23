import { OrderSummary, type SummaryLine } from '@/components/checkout/OrderSummary';
import type { BuyerDetails } from '@/types';

type Props = {
  title: string;
  startsAt: string;
  venue: string;
  city: string;
  lines: SummaryLine[];
  subtotal: number;
  fee: number;
  total: number;
  buyer: BuyerDetails;
  isFree: boolean;
  onBack: () => void;
  onContinue: () => void;
};

// Let the buyer check the order and their contact details before continuing.
export function ReviewStep({ buyer, isFree, onBack, onContinue, ...summary }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {/* Reuse the shared price breakdown so review matches the rest of checkout. */}
      <OrderSummary {...summary} />
      {/* Confirm the details that will be attached to the order. */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
        <h2 className="mb-1 font-bold">Your details</h2>
        <p>{buyer.name}</p>
        <p>{buyer.email}</p>
        <p>{buyer.phone}</p>
      </section>
      {/* Return to edit details or continue; free orders can be placed immediately. */}
      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="h-12 flex-1 rounded-lg border border-slate-400 bg-white font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">
          Edit details
        </button>
        <button type="button" onClick={onContinue} className="h-12 flex-2 rounded-lg bg-orange-700 font-bold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">
          {isFree ? 'Place order' : 'Continue to payment'}
        </button>
      </div>
    </div>
  );
}