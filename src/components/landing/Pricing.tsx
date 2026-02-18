import { useTranslations } from "next-intl";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function Pricing() {
  const t = useTranslations("pricing");

  const freeFeatures = t.raw("free.features") as string[];
  const proFeatures = t.raw("pro.features") as string[];

  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <AnimateOnScroll>
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        </AnimateOnScroll>

        <div className="mt-16 mx-auto grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
          <AnimateOnScroll delay={0.1}>
            <PricingCard
              name={t("free.name")}
              price={t("free.price")}
              description={t("free.description")}
              features={freeFeatures}
              cta={t("free.cta")}
            />
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2}>
            <PricingCard
              name={t("pro.name")}
              price={t("pro.price")}
              description={t("pro.description")}
              features={proFeatures}
              cta={t("pro.cta")}
              highlighted
              badge={t("popular")}
            />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
