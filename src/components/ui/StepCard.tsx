import type { LucideIcon } from "lucide-react";

interface StepCardProps {
  number: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function StepCard({ number, title, description, icon: Icon }: StepCardProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white text-xl font-bold shadow-lg">
          {number}
        </div>
        <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
          <Icon size={16} />
        </div>
      </div>
      <h3 className="mt-6 text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
        {description}
      </p>
    </div>
  );
}
