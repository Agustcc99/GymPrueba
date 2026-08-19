import { useEffect, useRef, useState } from "react";

/**
 * Cronómetro de intervalos trabajo/descanso en bucle.
 * Devuelve la fase actual, lo que falta, el avance 0..1, la ronda y la hora local.
 */
export function useRoundTimer({ work, rest, total }) {
  const cycle = work + rest;
  const start = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      setElapsed((Date.now() - start.current) / 1000);
      setClock(
        new Date().toLocaleTimeString("es-AR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, []);

  const t = elapsed % cycle;
  const working = t < work;
  const phaseLeft = working ? work - t : cycle - t;
  const phaseTotal = working ? work : rest;

  return {
    working,
    phaseLeft,
    progress: 1 - phaseLeft / phaseTotal,
    round: (Math.floor(elapsed / cycle) % total) + 1,
    total,
    clock,
  };
}
