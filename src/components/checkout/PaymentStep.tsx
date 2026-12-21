'use client';

import { useRef, useState } from 'react';
import { sleep } from '@/lib/delay';
import { formatNaira } from '@/lib/format';

const PAYMENT_DELAY_MS = 2000;

type Props = {
  total: number;
  onPaid: () => void;
  onBack: () => void;
};

export function PaymentStep({ total, onPaid, onBack }: Props) {
  const [paying, setPaying] = useState(false);
  const locked = useRef(false);

  const handlePay = async () => {
    if (locked.current) return; // a second press does nothing
    locked.current = true;
    setPaying(true);
    await sleep(PAYMENT_DELAY_MS);
    onPaid();
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
        This is a simulated payment. No card is charged and you should never enter real card details here.
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={onBack} disabled={paying} className="h-12 flex-1 rounded-lg border border-slate-400 bg-white font-medium hover:bg-slate-100 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">
          Back
        </button>
        <button type="button" onClick={handlePay} disabled={paying} aria-busy={paying} className="h-12 flex-2 rounded-lg bg-orange-700 font-bold text-white hover:bg-orange-800 disabled:cursor-not-allowed disabled:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">
          {paying ? 'Processing payment…' : `Pay ${formatNaira(total)}`}
        </button>
      </div>
    </div>
  );
}