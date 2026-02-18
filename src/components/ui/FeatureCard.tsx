import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group rounded-2xl border border-border bg-white p-6 transition-all hover:border-primary-light hover:shadow-lg">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-lightest text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <Icon size={24} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}
