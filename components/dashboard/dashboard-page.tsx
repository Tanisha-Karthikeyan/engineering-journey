export function DashboardPage() {
  return (
    <main className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Engineering Journey
        </h1>

        <p className="mt-2 text-muted-foreground">
          Track your coding progress and stay consistent every day.
        </p>
      </div>

      <section className="rounded-lg border border-dashed p-8">
        <p className="text-muted-foreground">
          Statistics cards will be added here.
        </p>
      </section>

      <section className="rounded-lg border border-dashed p-8">
        <p className="text-muted-foreground">
          Recent activity will be added here.
        </p>
      </section>

      <section className="rounded-lg border border-dashed p-8">
        <p className="text-muted-foreground">
          Progress overview will be added here.
        </p>
      </section>

      <section className="rounded-lg border border-dashed p-8">
        <p className="text-muted-foreground">
          Quick actions will be added here.
        </p>
      </section>
    </main>
  );
}
