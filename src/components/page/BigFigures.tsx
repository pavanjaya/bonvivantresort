// Large serif times or figures with small labels, separated by hairlines.
export default function BigFigures({
  items,
  className = "",
}: {
  items: [string, string][];
  className?: string;
}) {
  return (
    <dl className={`flex flex-wrap gap-y-8 divide-x divide-border ${className}`}>
      {items.map(([label, value]) => (
        <div key={label} className="px-6 first:pl-0 last:pr-0 sm:px-10">
          <dt className="text-label uppercase text-muted">{label}</dt>
          <dd className="mt-2 whitespace-nowrap font-serif text-2xl font-light text-foreground sm:text-4xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
