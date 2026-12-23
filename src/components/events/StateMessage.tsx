type Props = {
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
};

// Reuse the same accessible message layout for empty states and recoverable errors.
export function StateMessage({ title, message, actionLabel, onAction }: Props) {
  return (
    <div role="status" className="mx-auto flex max-w-sm flex-col items-center gap-2 py-16 text-center">
      <h2 className="text-lg font-bold text-[#14213D]">{title}</h2>
      <p className="text-sm text-slate-600">{message}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-3 h-12 rounded-lg bg-orange-700 px-6 font-bold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
      >
        {actionLabel}
      </button>
    </div>
  );
}