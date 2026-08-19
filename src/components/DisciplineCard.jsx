import Shot from "./ui/Shot.jsx";

export default function DisciplineCard({ discipline, span }) {
  const d = discipline;

  return (
    <article className={"k-card " + span}>
      <Shot src={d.img} alt={d.name} />
      <div className="k-card__veil" />
      <div className="k-card__beam" />

      <div className="k-card__body">
        <div className="flex items-center gap-3 mb-3">
          <span className="k-tick" />
          <span className="k-mono k-tiny text-smoke">{d.tempo}</span>
        </div>

        <h3 className="k-display text-3xl sm:text-4xl text-white">{d.name}</h3>
        <p className="mt-3 text-sm leading-relaxed max-w-md text-smoke">{d.copy}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5">
          <span className="k-mono k-tiny k-red">{d.load}</span>
          <span className="k-mono k-tiny text-ash">{d.slots}</span>
        </div>
      </div>

      <span className="k-card__edge" />
    </article>
  );
}
