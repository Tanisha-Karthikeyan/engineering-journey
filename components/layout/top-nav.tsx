export function TopNav() {
  return (
    <header className="flex h-[var(--header-height)] items-center justify-between border-b bg-background px-6">
      <h2 className="text-xl font-semibold tracking-tight">
        Engineering Journey
      </h2>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">Actions</span>
      </div>
    </header>
  );
}
