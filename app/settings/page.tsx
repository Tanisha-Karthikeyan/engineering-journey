import { SettingsForm } from "@/components/settings/settings-form";

export default function SettingsPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

        <p className="mt-2 text-muted-foreground">
          Configure your Engineering Journey preferences.
        </p>
      </div>

      <SettingsForm />
    </section>
  );
}
