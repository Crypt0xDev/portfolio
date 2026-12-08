export function UiSectionTitle({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <h2
      id={id}
      className="reveal mb-8 flex items-baseline gap-3 text-2xl font-bold tracking-tight text-white sm:mb-10 sm:text-3xl"
    >
      <span aria-hidden="true" className="font-mono text-sm font-medium text-(--brand)">
        {index}
      </span>
      {title}
      <span
        aria-hidden="true"
        className="reveal-line ml-2 h-px flex-1 self-center bg-linear-to-r from-white/20 to-transparent"
      />
    </h2>
  );
}
