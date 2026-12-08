type Tech = { name: string; logo: string };

function Chip({ tech }: { tech: Tech }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-white/4 py-2 pl-3 pr-4 text-sm font-medium text-(--muted)">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={tech.logo} alt="" width={18} height={18} className="h-4.5 w-4.5 object-contain" />
      {tech.name}
    </span>
  );
}

/**
 * Carrusel infinito de tecnologías con sus logos.
 * El carrusel es decorativo (aria-hidden); la lista real queda para lectores de pantalla
 * y se muestra en lugar del carrusel cuando el sistema pide reducir el movimiento.
 */
export function TechMarquee({ items, minItems = 12 }: { items: Tech[]; minItems?: number }) {
  // Con pocos elementos se repiten hasta llenar el ancho de la pantalla.
  const times = Math.max(1, Math.ceil(minItems / Math.max(items.length, 1)));
  const filled = Array.from({ length: times }, () => items).flat();

  return (
    <>
      <div aria-hidden="true" className="tech-marquee marquee-mask overflow-hidden py-1">
        <div className="marquee-track flex w-max gap-3">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3">
              {filled.map((tech, i) => (
                <Chip key={`${copy}-${i}`} tech={tech} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <ul className="tech-static flex flex-wrap gap-2">
        {items.map((tech) => (
          <li key={tech.name}>
            <Chip tech={tech} />
          </li>
        ))}
      </ul>
    </>
  );
}
