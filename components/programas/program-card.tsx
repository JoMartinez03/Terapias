import { Button } from "@/components/ui/button";
import { isProgramAvailable, programCta, type Program } from "@/data/programs";
import { cn } from "@/lib/cn";

export function ProgramCard({ program }: { program: Program }) {
  const cta = programCta(program);
  const forthcoming = !isProgramAvailable(program);

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border p-7 transition-all duration-300",
        forthcoming
          ? "border-rose/25 bg-surface hover:-translate-y-1 hover:border-rose/70"
          : "border-gold/50 bg-card shadow-xl ring-1 ring-gold/30",
      )}
    >
      {!forthcoming && (
        <p
          aria-hidden={program.featured ? undefined : true}
          className={cn(
            "mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-gold/70 bg-background px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-rose-deep",
            !program.featured && "invisible",
          )}
        >
          {program.featured ? "Destacado" : "\u00a0"}
        </p>
      )}
      {forthcoming && (
        <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-rose/50 bg-background px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-taupe">
          Próximamente
        </p>
      )}
      <p
        className={cn(
          "text-xs font-medium uppercase tracking-[0.25em]",
          forthcoming ? "text-taupe" : "text-rose-deep",
        )}
      >
        {program.kind}
      </p>
      <h3 className="mt-3 font-serif text-2xl font-medium text-ink md:text-3xl">
        {program.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-taupe">
        {program.description}
      </p>
      <div className="mt-6 flex items-end justify-end border-t border-ink/10 pt-5">
        <Button
          href={cta.href ?? "#"}
          variant={forthcoming ? "outline" : "primary"}
          size="md"
          external={cta.external}
          pendingTitle={cta.pending}
          disabled={!cta.href}
        >
          {cta.label}
        </Button>
      </div>
    </article>
  );
}
