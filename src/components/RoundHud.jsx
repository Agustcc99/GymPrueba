import { ROUND } from "../data/content.js";
import { useRoundTimer } from "../hooks/useRoundTimer.js";
import { clockFace } from "../lib/format.js";

const R = 52;
const C = 2 * Math.PI * R;

/**
 * Elemento firma: el HUD de ronda en vivo. Trabajo/descanso corriendo en
 * pantalla, porque en Kronos lo que se mide es el tiempo bajo tensión.
 */
export default function RoundHud() {
  const { working, phaseLeft, progress, round, total, clock } = useRoundTimer(ROUND);

  return (
    <div className="k-hud p-5 w-full max-w-xs">
      <div className="flex items-center justify-between mb-5">
        <span className="k-eyebrow">Piso 01 · en vivo</span>
        <span className="k-tick k-pulse" />
      </div>

      <div className="flex items-center gap-5">
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          className="k-hud__ring shrink-0"
          aria-hidden="true"
        >
          <circle className="k-hud__track" cx="60" cy="60" r={R} fill="none" strokeWidth="2" />
          <circle
            className={"k-hud__prog" + (working ? "" : " k-hud__prog--rest")}
            cx="60"
            cy="60"
            r={R}
            fill="none"
            strokeWidth="3"
            strokeLinecap="butt"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
          />
        </svg>

        <div className="min-w-0">
          <p className="k-mono text-3xl leading-none text-white">{clockFace(phaseLeft)}</p>
          <p className={"k-mono text-xs tracking-widest mt-2 " + (working ? "k-red" : "text-ash")}>
            {working ? "TRABAJO" : "DESCANSO"}
          </p>
          <p className="k-mono text-xs mt-1 text-ash">
            RONDA {String(round).padStart(2, "0")}/{total}
          </p>
        </div>
      </div>

      <div className="k-rule my-5" />
      <div className="flex items-center justify-between">
        <span className="k-eyebrow">Hora del piso</span>
        <span className="k-mono text-sm text-white">{clock}</span>
      </div>
    </div>
  );
}
