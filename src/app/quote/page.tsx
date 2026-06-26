import { AppShell } from "@/components/app-shell";
import { QuoteForm } from "@/components/quote-form";

export default function QuotePage() {
  return (
    <AppShell eyebrow="Quote requests" title="Create a transport quote">
      <QuoteForm />
    </AppShell>
  );
}
