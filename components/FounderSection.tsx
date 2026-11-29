import Image from "next/image";
import { Code2, HeartHandshake, Rocket, Sparkles } from "lucide-react";
import { WaveDivider } from "@/components/WaveDivider";

const FACETS = [
  {
    icon: Code2,
    title: "Ingeniera de Software",
    detail: "Diseña y construye cada parte de Andawanda, del juego al seguimiento del progreso.",
    color: "bg-mint-100 text-mint-700",
  },
  {
    icon: HeartHandshake,
    title: "Mamá",
    detail: "Crea la plataforma que quiere para su propia familia: segura, divertida y con propósito.",
    color: "bg-mustard-100 text-mustard-600",
  },
  {
    icon: Rocket,
    title: "Fundadora",
    detail: "Lidera la visión de Andawanda: que aprender sea, para cada niño, un juego.",
    color: "bg-lavender-100 text-lavender-600",
  },
] as const;

export function FounderSection() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-coral-50 px-4 py-1.5 font-display text-sm font-semibold text-coral-500">
            <Sparkles className="h-4 w-4" />
            Quién está detrás de Andawanda
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold text-cocoa-800 sm:text-4xl">
            Hecha por una mamá que programa
          </h2>
          <p className="mt-4 text-cocoa-500">
            Andawanda nace de unir la tecnología educativa con la mirada de una madre:
            saber <strong className="text-cocoa-700">qué</strong> necesita aprender tu hijo y
            construir la mejor manera de que lo disfrute.
          </p>
        </div>

        {/* Tarjeta de la fundadora */}
        <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-8 rounded-[2rem] border-4 border-cream-200 bg-cream-100 p-8 text-center shadow-chunky-sm sm:p-10 md:flex-row md:text-left">
          <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-soft">
            <Image
              src="/team/erika-contreras.png"
              alt="Foto de Erika Julieth Contreras"
              fill
              sizes="144px"
              className="object-cover"
            />
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold text-cocoa-800">
              Erika Julieth Contreras
            </h3>
            <p className="mt-1 text-sm font-medium text-cocoa-500">
              Fundadora de Andawanda · Ingeniera de Software · Mamá
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cocoa-600">
              Con experiencia sólida en desarrollo full-stack, fundó y construyó Andawanda
              para convertir el aprendizaje en un juego: gamificación, contenido interactivo
              y seguimiento del progreso académico para niños de 6 a 11 años.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
              {["Tecnología educativa", "Gamificación", "Progreso medible"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-cocoa-600 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Las tres facetas de la fundadora */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {FACETS.map((facet) => (
            <div key={facet.title} className="flex flex-col items-center text-center">
              <div className={`flex h-16 w-16 items-center justify-center rounded-full ${facet.color} shadow-soft`}>
                <facet.icon className="h-8 w-8" strokeWidth={2.2} />
              </div>
              <p className="mt-3 font-display font-semibold text-cocoa-800">{facet.title}</p>
              <p className="mt-1 max-w-xs text-sm text-cocoa-500">{facet.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <WaveDivider color="#EBE4FE" flip />
    </section>
  );
}
