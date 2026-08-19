import { Check } from "lucide-react";

import { money } from "../lib/format.js";

export default function PlanCard({ plan, cycle, selected, onSelect }) {
  const price = cycle === "monthly" ? plan.monthly : plan.yearly;

  return (
    <button
      type="button"
      onClick={() => onSelect(plan.id)}
      className={"k-plan" + (selected ? " k-plan--on" : "")}
      aria-pressed={selected}
    >
      {plan.flag && <span className="k-plan__flag">{plan.flag}</span>}

      <div className="flex items-center gap-3">
        <span className="k-tick" style={{ background: selected ? "#FF1E1E" : "#3a3a3a" }} />
        <span className="k-mono k-tiny text-ash">{plan.tag}</span>
      </div>

      <h3 className="k-display text-4xl sm:text-5xl text-white mt-5">{plan.name}</h3>
      <p className="text-sm mt-4 leading-relaxed text-smoke">{plan.line}</p>

      <div className="flex items-baseline gap-2 mt-8">
        <span className="k-mono text-3xl sm:text-4xl text-white">{money(price)}</span>
        <span className="k-mono k-micro text-ash">/ mes</span>
      </div>
      {cycle === "yearly" && (
        <p className="k-mono k-micro mt-2 text-ash">Facturado una vez al año</p>
      )}

      <div className="k-rule my-7" />

      <ul className="flex flex-col gap-3 list-none p-0 m-0">
        {plan.perks.map((perk) => (
          <li key={perk} className="flex gap-3 text-sm text-dust">
            <Check className="k-check mt-1" size={12} strokeWidth={3.6} aria-hidden="true" />
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      <span
        className="k-mono block mt-8 k-tiny"
        style={{ color: selected ? "#FF1E1E" : "#6d6d6d" }}
      >
        {selected ? "◼ PLAN ELEGIDO" : "◻ ELEGIR ESTE PLAN"}
      </span>
    </button>
  );
}
