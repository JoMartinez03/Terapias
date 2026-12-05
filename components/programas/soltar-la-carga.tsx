import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-heading";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { soltarLaCargaCheckoutUrl } from "@/data/programs";

const situaciones = ["Te levantás con cansancio aunque hayas dormido.", "Tu mente no para de noche y el insomnio se volvió habitual.", "Sentís tensión en el cuello, los hombros o la espalda.", "La ansiedad aparece y no sabés bien de dónde viene.", "Querés explorar lo emocional, pero no tenés herramientas.", "Sentís que solo sobrevivís el día."];
const etapas = [
  { title: "Entender", intro: "Empezá a mirar a tu cuerpo como un aliado y a explorar la relación entre emociones y bienestar.", days: [
    [1, "Tu cuerpo no está en tu contra, te está hablando", "Explorá cómo el estrés puede relacionarse con la tensión.", "Respiración para bajar la activación."],
    [2, "¿Qué emoción se esconde detrás de tu síntoma?", "Explorá cómo se relacionan tus emociones y sensaciones físicas.", "Escaneo corporal consciente."],
  ] },
  { title: "Explorar", intro: "Vas explorando distintas experiencias, con una pregunta para reflexionar cada día.", days: [
    [3, "La ansiedad no es tu enemiga", "Una mirada de aceptación hacia lo que sentís.", "Respiración coherente."],
    [4, "Por qué tu mente no para de noche", "Explorá tus pensamientos antes de dormir.", "Vaciado mental antes de dormir."],
    [5, "Tu cuerpo habla cuando vos no podés", "Observá la tensión muscular y tus sensaciones físicas.", "Automasaje y movimiento."],
  ] },
  { title: "Soltar y sostener", intro: "Pasás de entender a hacer, con un plan simple para acompañarte.", days: [
    [6, "Cómo empezar a liberar lo que tu cuerpo está sosteniendo", "Ejercicio de escritura para resignificar una emoción.", "Anclaje al presente."],
    [7, "Cómo sostener lo que despertaste", "Pequeños hábitos para acompañar a tu cuerpo en el día a día.", "Rutina corta de cierre diario."],
  ] },
];
const incluye = ["7 videos cortos de 10 a 15 minutos, uno por día.", "7 herramientas prácticas para usar cuando las necesites.", "Cuaderno de apoyo en PDF con 7 preguntas y los pasos de cada técnica.", "Bonus: secuencia de relajación de 15 minutos (auto Reiki o yoga suave).", "Acceso inmediato después de la compra, sin límite de visualizaciones."];
const faqs = [
  ["¿Necesito saber algo previo?", "No. Está pensado para cualquier persona, sin conocimientos previos de biodescodificación ni de ninguna terapia."],
  ["¿Tengo que hacerlo 7 días seguidos?", "Idealmente sí, porque cada día se apoya en el anterior. Pero podés seguir a tu ritmo."],
  ["¿Cuánto tiempo me lleva por día?", "Entre 10 y 15 minutos de video, más unos minutos para practicar y escribir tu reflexión."],
  ["¿Cómo accedo a los videos?", "Cuando comprás, recibís un mail con el acceso a la plataforma. Podés verlos desde el celular o la computadora."],
  ["¿Reemplaza una consulta médica o psicológica?", "No. Es un acompañamiento emocional y de autoconocimiento. Si tus síntomas son intensos o persistentes, consultá con un profesional de la salud."],
  ["¿Y si quiero seguir trabajando con vos?", "Al final del recorrido te cuento cómo podés seguir, con acompañamiento individual o en próximos programas."],
  ["¿Cómo pago?", "El pago se realiza a través de Hotmart, con las opciones disponibles en tu país."],
];
function Block({ label, title, children, alternate = false }: { label: string; title: string; children: ReactNode; alternate?: boolean }) {
  return <section className={alternate ? "bg-surface" : "bg-background"}><div className="wrap py-16 md:py-24 lg:py-28"><div className="mx-auto max-w-3xl text-center"><SectionLabel className="justify-center">{label}</SectionLabel><h2 className="mt-5 font-serif text-[2.2rem] font-medium leading-[1.1] tracking-tight md:text-[2.7rem]">{title}</h2></div><div className="mt-10">{children}</div></div></section>;
}
function Items({ items }: { items: string[] }) {
  return <ul className="space-y-3">{items.map(item => <li key={item} className="flex gap-3 leading-relaxed"><span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-rose-deep" /><span>{item}</span></li>)}</ul>;
}
function Purchase() {
  return (
    <Button
      href={soltarLaCargaCheckoutUrl}
      external
      size="lg"
      variant="primary"
      className="w-full sm:w-auto"
    >
      Quiero empezar mi recorrido
    </Button>
  );
}
export function SoltarLaCarga() {
  return <>
    <section className="bg-background"><div className="wrap py-16 md:py-24 lg:py-28"><Reveal><Link href="/#programas" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-taupe transition-colors hover:text-rose-deep"><ArrowRightIcon size={18} className="rotate-180" />Volver a programas</Link></Reveal><div className="mx-auto mt-10 max-w-4xl text-center"><SectionLabel className="justify-center">7 días para soltar la carga</SectionLabel><h1 className="mt-6 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight md:text-[3.1rem] lg:text-[3.9rem]">¿Por qué tu cuerpo no puede relajarse <em className="text-rose-deep">aunque vos quieras?</em></h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-taupe">Explorá la relación entre tus emociones y tu cuerpo, y conocé herramientas de bienestar para acompañar la ansiedad, el insomnio y la tensión en 7 días.</p><div className="mt-8"><Purchase /></div><p className="mt-4 text-sm text-taupe">7 videos cortos · Acceso inmediato tras la compra · Pago seguro con Hotmart</p></div></div></section>
    <Block label="Identificación" title="Este recorrido es para vos si…" alternate><div className="grid gap-4 md:grid-cols-2">{situaciones.map(text => <div key={text} className="rounded-2xl border border-rose/25 bg-background p-7 leading-relaxed">{text}</div>)}</div><p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-taupe">Si te reconociste en alguna de estas líneas, podés dedicarte un espacio de atención y cuidado. El estrés y las emociones pueden influir en cómo nos sentimos, aunque los síntomas también pueden tener otras causas.</p></Block>
    <Block label="El programa" title="7 días para soltar la carga"><div className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-taupe"><p>Un recorrido online de 7 videos cortos, uno por día, para explorar lo que sentís y empezar a acompañarte.</p><p className="mt-5">Cada día combina una nueva mirada, explicada de forma simple y cercana, y una herramienta concreta: respiración, escritura, movimiento o anclaje al presente.</p><p className="mt-5 font-medium text-ink">Todo a tu ritmo, desde tu casa, en videos de 10 a 15 minutos.</p></div></Block>
    <Block label="El recorrido" title="Tres etapas, siete días" alternate><div className="grid items-start gap-5 lg:grid-cols-3">{etapas.map((etapa,i) => <article key={etapa.title} className="rounded-2xl border border-rose/25 bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-rose/60 hover:shadow-lg"><p className="text-xs uppercase tracking-widest text-rose-deep">Etapa {i+1}</p><h3 className="mt-3 font-serif text-3xl">{etapa.title}</h3><p className="mt-3 text-taupe">{etapa.intro}</p><div className="mt-6 space-y-5">{etapa.days.map(([day,title,description,tool]) => <div key={day} className="border-t border-rose/30 pt-5"><p className="text-xs font-medium uppercase tracking-widest text-rose-deep">Día {day}</p><h4 className="mt-2 font-serif text-xl">{title}</h4><p className="mt-2 text-sm leading-relaxed text-taupe">{description}</p><p className="mt-3 text-sm font-medium text-ink">Herramienta: {tool}</p></div>)}</div></article>)}</div></Block>
    <Block label="Qué incluye" title="Herramientas para acompañarte"><div className="mx-auto max-w-3xl rounded-2xl border border-rose/30 bg-card p-7 md:p-10"><Items items={incluye}/></div></Block>
    <Block label="Objetivos" title="Lo que vas a explorar en estos 7 días" alternate><div className="mx-auto max-w-3xl"><Items items={["Comprender posibles vínculos entre estrés, emociones y sensaciones físicas.","Reconocer tus emociones y necesidades.","Practicar herramientas de relajación y autocuidado.","Explorar cargas emocionales que venís sosteniendo.","Cultivar una mayor conexión con vos misma."]}/><p className="mt-8 font-serif text-2xl italic text-rose-deep">No hace falta resolver todo en siete días. Podés empezar con un pequeño paso.</p></div></Block>
    <Block label="Para quién es" title="Un recorrido a tu ritmo"><div className="grid gap-5 md:grid-cols-2"><article className="rounded-2xl bg-card p-7"><h3 className="mb-5 font-serif text-2xl">Es para vos si…</h3><Items items={["Querés entender lo que te pasa y empezar con herramientas simples.","No tenés conocimientos previos.","Preferís avanzar a tu ritmo, en pocos minutos por día."]}/></article><article className="rounded-2xl border border-rose/30 p-7"><h3 className="mb-5 font-serif text-2xl">Puede que no sea para vos si…</h3><Items items={["Estás atravesando una crisis intensa que requiere atención profesional inmediata.","Buscás un tratamiento médico o psicológico: este recorrido no lo reemplaza."]}/></article></div></Block>
    <Block label="Sobre mí" title="Hola, soy Laura" alternate><div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-2"><div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-2xl"><Image src="/images/laura-sobre-mi.jpg" alt="Laura Sáez" fill sizes="(min-width: 768px) 320px, 90vw" className="object-cover"/></div><div className="space-y-4 leading-relaxed text-taupe"><p>Soy terapeuta integral y acompaño a personas interesadas en explorar el vínculo entre las emociones y el cuerpo.</p><p>Mi trabajo incorpora biodescodificación, Reiki y otras herramientas de autoconocimiento y bienestar.</p><p>Creé este recorrido para compartir herramientas de manera simple, accesible y a tu ritmo.</p><Button href="/sobre-mi" variant="outline">Conocé mi historia</Button></div></div></Block>
    {/* Testimonios: incorporar únicamente experiencias reales autorizadas cuando estén disponibles. */}
    <Block label="Preguntas frecuentes" title="Todo lo que necesitás saber"><div className="mx-auto max-w-3xl space-y-4">{faqs.map(([question,answer], i) => <Reveal key={question} delay={i * 60}><details className="group rounded-2xl border border-rose/30 bg-surface p-6 transition-colors hover:border-rose/60"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-ink md:text-xl [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="shrink-0 text-rose-deep transition-transform duration-300 group-open:rotate-45">+</span></summary><p className="mt-4 leading-relaxed text-taupe">{answer}</p></details></Reveal>)}</div></Block>
    <Block label="Tu próximo paso" title="Empezá tu recorrido" alternate><div className="mx-auto max-w-xl rounded-3xl border border-gold/50 bg-card p-8 text-center ring-1 ring-gold/30 md:p-10"><h3 className="font-serif text-3xl">7 días para soltar la carga</h3><p className="mt-6 font-serif text-5xl text-rose-deep">$22.222</p><p className="mt-2 text-sm text-taupe">ARS o su equivalente en tu moneda local</p><div className="my-7 text-left"><Items items={incluye}/></div><Purchase/><p className="mt-4 text-sm text-taupe">Pago seguro · Acceso inmediato tras la compra</p><p className="mt-6 font-serif text-xl italic">Tu cuerpo merece un espacio de escucha y cuidado.</p></div></Block>
    <section className="bg-background"><div className="wrap py-8 text-center text-sm leading-relaxed text-taupe">Este programa es un acompañamiento emocional y de autoconocimiento. No reemplaza la atención médica, psicológica ni psiquiátrica. Si tenés síntomas intensos o persistentes, consultá con un profesional de la salud.</div></section>
  </>;
}
