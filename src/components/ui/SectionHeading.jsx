/**
 * Encabezado de sección: eyebrow + titular display, con espacio a la derecha
 * para los controles de la sección (filtros, switch de facturación).
 */
export default function SectionHeading({ eyebrow, children, aside }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
      <div>
        <p className="k-eyebrow mb-4">{eyebrow}</p>
        <h2 className="k-display k-h2 text-white">{children}</h2>
      </div>
      {aside}
    </div>
  );
}
