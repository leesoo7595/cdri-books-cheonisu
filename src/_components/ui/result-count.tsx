interface ResultCountProps {
  label: string;
  count: number;
}

export function ResultCount({ label, count }: ResultCountProps) {
  return (
    <p className="flex gap-4 text-caption" aria-live="polite">
      <span>{label}</span>
      <span>
        총 <span className="font-medium text-primary">{count.toLocaleString('ko-KR')}</span>건
      </span>
    </p>
  );
}
