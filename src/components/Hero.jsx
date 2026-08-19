import { IMAGES } from "../data/content.js";
import RoundHud from "./RoundHud.jsx";
import Shot from "./ui/Shot.jsx";

export default function Hero() {
  return (
    <section id="top" className="k-hero flex flex-col justify-end pt-28">
      <div className="k-hero__media">
        <Shot
          src={IMAGES.hero}
          alt="Atleta entrenando en el piso principal de Kronos"
          loading="eager"
        />
      </div>
      <div className="k-hero__grade" />
      <div className="k-hero__scan" />

      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8 pb-10 sm:pb-16">
        <div className="k-hero__grid">
          <div>
            <p className="k-eyebrow k-fadeup mb-6" style={{ animationDelay: ".05s" }}>
              Córdoba · desde 2016 · 1.100 m² de piso
            </p>

            <h1 className="k-display k-h1">
              <span className="block k-fadeup text-white" style={{ animationDelay: ".12s" }}>
                Time
              </span>
              <span className="block k-fadeup text-white" style={{ animationDelay: ".2s" }}>
                Under
              </span>
              <span className="block k-fadeup k-hollow" style={{ animationDelay: ".28s" }}>
                Tension
              </span>
            </h1>

            <div className="k-fadeup mt-8 max-w-xl" style={{ animationDelay: ".38s" }}>
              <p className="text-base sm:text-lg leading-relaxed text-dust">
                Kronos no vende clases sueltas. Entrenás bajo un programa escrito, con un coach
                que mira cada serie y un cronómetro que no negocia. Fuerza, combate y motor en
                un mismo piso.
              </p>
            </div>

            <div className="k-fadeup mt-10 flex flex-wrap gap-4" style={{ animationDelay: ".46s" }}>
              <a href="#membresias" className="k-btn k-btn--solid">
                Reservar sesión de prueba
              </a>
              <a href="#disciplinas" className="k-btn k-btn--ghost">
                Ver el piso
              </a>
            </div>
          </div>

          <div className="k-hero__hud k-fadeup" style={{ animationDelay: ".56s" }}>
            <RoundHud />
          </div>
        </div>
      </div>
    </section>
  );
}
