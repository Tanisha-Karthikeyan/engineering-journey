type BarRow = {
  label: string;
  value: number;
  total: number;
};

type BreakdownBarsProps = {
  rows: BarRow[];
  barClassName?: string;
};

export function BreakdownBars({ rows, barClassName }: BreakdownBarsProps) {
  if (rows.length === 0) {
    return <p className="text-sm text-muted-foreground">No data yet.</p>;
  }

  return (
    <div className="space-y-4">
      {rows.map((row) => {
        const percentage = row.total === 0 ? 0 : Math.round((row.value / row.total) * 100);

        return (
          <div key={row.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium">{row.label}</span>
              <span className="text-muted-foreground">
                {row.value} / {row.total}
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-muted">
              <div
                className={barClassName ?? "h-2 rounded-full bg-primary"}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
