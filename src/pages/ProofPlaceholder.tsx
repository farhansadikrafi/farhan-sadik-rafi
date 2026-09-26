import { Clock3 } from "lucide-react";
import { ProofPageShell } from "@/components/ProofPageShell";

interface ProofPlaceholderProps {
  eyebrow: string;
  title: string;
}

export default function ProofPlaceholder({ eyebrow, title }: ProofPlaceholderProps) {
  return (
    <ProofPageShell
      eyebrow={eyebrow}
      title={title}
      description="A detailed record of this work is being prepared."
    >
      <section className="mt-12 border-y border-secondary py-16 text-center">
        <Clock3 className="mx-auto h-7 w-7 text-primary" />
        <p className="mt-5 font-display text-sm font-semibold uppercase text-foreground">Details coming soon</p>
      </section>
    </ProofPageShell>
  );
}