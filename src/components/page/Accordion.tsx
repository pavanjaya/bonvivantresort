import { Plus } from "lucide-react";

// Hairline list that opens one item at a time.
export default function Accordion({
  name,
  items,
  className = "",
}: {
  name: string;
  items: { title: string; detail: string }[];
  className?: string;
}) {
  return (
    <div className={`stay-accordion border-b border-border ${className}`}>
      {items.map((item, i) => (
        <details
          key={item.title}
          name={name}
          open={i === 0}
          className="group border-t border-border"
        >
          <summary className="flex list-none items-center justify-between gap-6 py-6 text-base text-foreground transition-colors hover:text-cta [&::-webkit-details-marker]:hidden">
            {item.title}
            <Plus
              size={18}
              strokeWidth={1.25}
              className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-xl pb-7 text-sm leading-relaxed text-foreground/65">
            {item.detail}
          </p>
        </details>
      ))}
    </div>
  );
}
