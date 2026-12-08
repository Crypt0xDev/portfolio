import Image from 'next/image';

type UiTech = { name: string; logo: string };

function UiTechChip({ tech }: { tech: UiTech }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-white/4 py-2 pl-3 pr-4 text-sm font-medium text-(--text-muted)">
      <Image src={tech.logo} alt="" width={18} height={18} className="h-4.5 w-4.5 object-contain" />
      {tech.name}
    </span>
  );
}

export function UiTechMarquee({
  items,
  minItems = 12,
  decorative = false,
}: {
  items: UiTech[];
  minItems?: number;
  decorative?: boolean;
}) {
  const times = Math.max(1, Math.ceil(minItems / Math.max(items.length, 1)));
  const filled = Array.from({ length: times }, () => items).flat();

  return (
    <>
      <div aria-hidden="true" className="tech-marquee marquee-mask overflow-hidden py-1">
        <div className="marquee-track flex w-max gap-3">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3">
              {filled.map((tech, i) => (
                <UiTechChip key={`${copy}-${i}`} tech={tech} />
              ))}
            </div>
          ))}
        </div>
      </div>
      {!decorative && (
        <ul className="tech-static flex flex-wrap gap-2">
          {items.map((tech) => (
            <li key={tech.name}>
              <UiTechChip tech={tech} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
