// Show the buyer which checkout step they are on and how many steps remain.
export function StepIndicator({ step, total }: { step: number; total: number }) {
  return (
    <div>
      <p className="text-sm text-slate-600">Step {step} of {total}</p>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i < step ? 'bg-[#14213D]' : 'bg-slate-300'}`} />
        ))}
      </div>
    </div>
  );
}