import { useMemo, useState } from "react";

import { DISCIPLINES, DISCIPLINE_FILTERS, GRID_SPANS } from "../data/content.js";
import DisciplineCard from "./DisciplineCard.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

export default function Disciplines() {
  const [filter, setFilter] = useState("todo");

  const list = useMemo(
    () => (filter === "todo" ? DISCIPLINES : DISCIPLINES.filter((d) => d.family === filter)),
    [filter]
  );

  return (
    <section id="disciplinas" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Qué se entrena acá"
          aside={
            <div className="flex flex-wrap gap-2">
              {DISCIPLINE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={"k-filter" + (filter === f.id ? " k-filter--on" : "")}
                  aria-pressed={filter === f.id}
                >
                  {f.label}
                </button>
              ))}
            </div>
          }
        >
          Seis disciplinas.
          <br />
          <span className="k-red">Un solo reloj.</span>
        </SectionHeading>

        <div className="k-grid">
          {list.map((d, i) => (
            <DisciplineCard key={d.id} discipline={d} span={GRID_SPANS[i % GRID_SPANS.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
