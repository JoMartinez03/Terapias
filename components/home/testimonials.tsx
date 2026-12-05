import Script from "next/script";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-background">
      <div className="wrap py-16 md:py-24 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Testimonios</SectionLabel>
            <SectionTitle className="mt-6 text-ink">
              Lo que dicen quienes ya transitaron este camino
            </SectionTitle>
            <p className="mt-5 leading-relaxed text-taupe">
              Experiencias compartidas en Google sobre la atención de Laura.
            </p>
          </div>
        </Reveal>

        <Script
          id="elfsight-platform"
          src="https://elfsightcdn.com/platform.js"
          strategy="afterInteractive"
        />
        <div className="mt-10 min-w-0 md:mt-14">
          <div
            className={`elfsight-app-${site.googleReviews.widgetId}`}
            data-elfsight-app-lazy=""
          />
        </div>

        <div className="mt-8 text-center">
          <Button href={site.googleReviews.url} variant="outline" external>
            Ver todas las reseñas en Google
          </Button>
        </div>
      </div>
    </section>
  );
}
