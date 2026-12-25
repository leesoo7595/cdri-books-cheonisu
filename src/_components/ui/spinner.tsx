export function Spinner({ label = '불러오는 중' }: { label?: string }) {
  return (
    <div role="status" className="flex justify-center py-10">
      <span className="size-8 animate-spin rounded-full border-4 border-line border-t-primary" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
