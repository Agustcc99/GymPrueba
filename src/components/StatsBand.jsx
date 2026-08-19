import { BAND_STATS } from "../data/content.js";

export default function StatsBand() {
  return (
    <section className="k-band" aria-label="Datos del piso">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="k-band__grid">
          {BAND_STATS.map((b) => (
            <div key={b.k} className="k-band__cell py-8 px-4 sm:px-6">
              <p className="k-mono text-lg sm:text-xl text-white">{b.k}</p>
              <p className="k-eyebrow k-eyebrow--tight mt-2">{b.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
