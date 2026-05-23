interface ProgressBarProps {
  value: number;
}

export function ProgressBar({ value }: ProgressBarProps) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
      <div
        className="h-full rounded-full bg-gradient-to-r from-navy-700 via-navy-500 to-gold-400 transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
