type LegendItem = {
  label: string;
  color: string;
  dashed?: boolean;
};

export function ChartLegend({ items }: { items: LegendItem[] }) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <span
            className={
              item.dashed
                ? "h-0 w-4 border-t-2 border-dashed"
                : "h-0.5 w-4 rounded-full"
            }
            style={
              item.dashed
                ? { borderColor: item.color }
                : { backgroundColor: item.color }
            }
            aria-hidden="true"
          />
          {item.label}
        </span>
      ))}
    </div>
  );
}
