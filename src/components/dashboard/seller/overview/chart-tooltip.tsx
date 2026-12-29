type TooltipRow = {
  label: string;
  value: string;
  color?: string;
};

type OverviewTooltipProps = {
  title: string;
  rows: TooltipRow[];
};

export function OverviewTooltip({ title, rows }: OverviewTooltipProps) {
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
      <p className="font-semibold text-foreground">{title}</p>
      <div className="mt-1 flex flex-col gap-0.5">
        {rows.map((row) => (
          <p
            key={row.label}
            className="flex items-center gap-1.5 text-muted-foreground"
          >
            {row.color ? (
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: row.color }}
                aria-hidden="true"
              />
            ) : null}
            <span>{row.label}:</span>
            <span className="font-medium text-foreground">{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
