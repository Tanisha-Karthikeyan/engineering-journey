import Link from "next/link";

import { Button } from "@/components/ui/button";

const actions = [
  {
    label: "Add Problem",
    href: "/problems",
  },
  {
    label: "View Problems",
    href: "/problems",
  },
  {
    label: "View Progress",
    href: "/progress",
  },
  {
    label: "Settings",
    href: "/settings",
  },
];

export function QuickActions() {
  return (
    <section className="rounded-lg border p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Quick Actions</h2>

        <p className="text-sm text-muted-foreground">
          Navigate to the most frequently used pages.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {actions.map((action) => (
          <Link key={action.href + action.label} href={action.href}>
            <Button className="w-full justify-start">{action.label}</Button>
          </Link>
        ))}
      </div>
    </section>
  );
}
