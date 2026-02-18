import { useTranslations } from "next-intl";
import { Bluetooth, Activity, TrendingUp } from "lucide-react";
import { StepCard } from "@/components/ui/StepCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const steps = [
  { key: "step1", icon: Bluetooth },
  { key: "step2", icon: Activity },
  { key: "step3", icon: TrendingUp },
] as const;

export function HowItWorks() {
  const t = useTranslations("howItWorks");

  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <AnimateOnScroll>
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        </AnimateOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {steps.map(({ key, icon }, i) => (
            <AnimateOnScroll key={key} delay={i * 0.2}>
              <div className="relative">
                {/* Connector line (hidden on mobile, shown between steps on desktop) */}
                {i < steps.length - 1 && (
                  <div className="absolute top-8 left-[calc(50%+40px)] hidden h-0.5 w-[calc(100%-80px)] bg-gradient-to-r from-primary to-primary-light md:block" />
                )}
                <StepCard
                  number={i + 1}
                  title={t(`${key}.title`)}
                  description={t(`${key}.description`)}
                  icon={icon}
                />
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
