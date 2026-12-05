import { Reveal } from "@/components/ui/reveal";
import { ProgramCard } from "@/components/programas/program-card";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { programs } from "@/data/programs";

export function Programs() {
  return (
    <section id="programas" className="bg-background text-ink">
      <div className="wrap py-16 md:py-24 lg:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel>Programas digitales</SectionLabel>
            <SectionTitle className="mt-6 text-ink">
              Empezá tu proceso
              <br />
              desde{" "}
              <em className="text-rose-deep underline decoration-gold decoration-2 underline-offset-8">
                donde estés
              </em>
            </SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-taupe">
              Recursos y programas digitales para quienes quieren ir más
              profundo.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {programs.map((program, i) => (
            <Reveal key={program.slug} delay={i * 70} className="h-full">
              <ProgramCard program={program} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}