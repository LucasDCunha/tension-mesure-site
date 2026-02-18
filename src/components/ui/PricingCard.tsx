import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
}

export function PricingCard({
  name,
  price,
  description,
  features,
  cta,
  highlighted = false,
  badge,
}: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl border p-8 ${
        highlighted
          ? "border-primary bg-white shadow-xl ring-2 ring-primary"
          : "border-border bg-white"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
          {badge}
        </span>
      )}

      <h3 className="text-xl font-bold text-foreground">{name}</h3>
      <p className="mt-1 text-sm text-muted">{description}</p>

      <div className="mt-6">
        <span className="text-4xl font-bold text-foreground">{price}</span>
      </div>

      <ul className="mt-8 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check
              size={18}
              className={`mt-0.5 flex-shrink-0 ${
                highlighted ? "text-primary" : "text-muted"
              }`}
            />
            <span className="text-sm text-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-colors ${
          highlighted
            ? "bg-primary text-white hover:bg-primary-dark"
            : "bg-gray-100 text-foreground hover:bg-gray-200"
        }`}
        disabled={cta === "Coming Soon" || cta === "Em Breve"}
      >
        {cta}
      </button>
    </div>
  );
}
