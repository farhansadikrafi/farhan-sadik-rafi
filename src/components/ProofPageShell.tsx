import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface ProofPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function ProofPageShell({ eyebrow, title, description, children }: ProofPageShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 hero-blueprint-grid opacity-30" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
        <Button
          asChild
          variant="ghost"
          className="mb-12 rounded-sm px-0 font-display text-xs font-bold uppercase text-primary hover:bg-transparent hover:text-foreground"
        >
          <Link to="/#home-metrics">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <header className="max-w-3xl border-l-2 border-primary pl-5">
          <p className="font-display text-xs font-semibold uppercase text-primary">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl font-body text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </header>

        {children}
      </div>
    </main>
  );
}