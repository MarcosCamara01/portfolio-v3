const format = (n: number) => n.toLocaleString('en-US');

export function StarCount({ value }: { value: number }) {
  const count = format(value);

  return (
    <span className="shrink-0 bg-signal px-2.5 py-1.5 text-[15px] font-bold tabular-nums text-signal-on">
      <span aria-hidden>★ {count}</span>
      <span className="sr-only">{count} GitHub stars</span>
    </span>
  );
}
