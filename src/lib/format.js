/** Formatea un importe en pesos argentinos: 62000 -> "$62.000" */
export const money = (n) => "$" + n.toLocaleString("es-AR");

/** Segundos -> "MM:SS" con relleno de ceros. */
export const clockFace = (seconds) => {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${m}:${s}`;
};
