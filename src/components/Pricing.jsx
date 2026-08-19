import { useState } from "react";

import { PLANS } from "../data/content.js";
import { money } from "../lib/format.js";
import PlanCard from "./PlanCard.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

export default function Pricing() {
  const [cycle, setCycle] = useState("monthly");
  const [selected, setSelected] = useState("circle");

  const plan = PLANS.find((p) => p.id === selected);
  const price = cycle === "monthly" ? plan.monthly : plan.yearly;

  return (
    <section id="membresias" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Membresías"
          aside={
            <div className="k-switch self-start" role="group" aria-label="Ciclo de facturación">
              <button
                type="button"
                className={cycle === "monthly" ? "k-switch--on" : ""}
                aria-pressed={cycle === "monthly"}
                onClick={() => setCycle("monthly")}
              >
                Mensual
              </button>
              <button
                type="button"
                className={cycle === "yearly" ? "k-switch--on" : ""}
                aria-pressed={cycle === "yearly"}
                onClick={() => setCycle("yearly")}
              >
                Anual −18%
              </button>
            </div>
          }
        >
          Dos formas
          <br />
          de entrar.
        </SectionHeading>

        <div className="k-plans">
          {PLANS.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              cycle={cycle}
              selected={selected === p.id}
              onSelect={setSelected}
            />
          ))}
        </div>

        <div className="k-summary flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-10 p-6">
          <div>
            <p className="k-mono k-tiny text-ash">Seleccionado</p>
            <p className="k-display text-2xl text-white mt-2">
              {plan.name} · {money(price)}
              <span className="k-mono text-xs text-ash"> /mes</span>
            </p>
          </div>
          <a href="#contacto" className="k-btn k-btn--solid whitespace-nowrap">
            {plan.cta}
          </a>
        </div>

        <p className="k-mono k-micro mt-4 text-ash">
          La primera sesión es sin cargo. Sin permanencia mínima: se avisa con 30 días.
        </p>
      </div>
    </section>
  );
}
