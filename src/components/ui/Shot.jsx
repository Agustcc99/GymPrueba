import { useState } from "react";

/**
 * Imagen con degradado de respaldo: si Unsplash falla, el bloque sigue
 * siendo oscuro e intencional en lugar de mostrar un ícono roto.
 */
export default function Shot({ src, alt, className = "", loading = "lazy" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
