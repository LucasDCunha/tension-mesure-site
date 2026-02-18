import { useTranslations } from "next-intl";
import {
  Bluetooth,
  Users,
  ArrowLeftRight,
  LineChart,
  WifiOff,
  Globe,
  FileSpreadsheet,
  Cloud,
} from "lucide-react";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const featureKeys = [
  { key: "ble", icon: Bluetooth },
  { key: "clients", icon: Users },
  { key: "imbalance", icon: ArrowLeftRight },
  { key: "charts", icon: LineChart },
  { key: "offline", icon: WifiOff },
  { key: "language", icon: Globe },
  { key: "export", icon: FileSpreadsheet },
  { key: "cloud", icon: Cloud },
] as const;

export function Features() {
  const t = useTranslations("features");

  return (
    <section id="features" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <AnimateOnScroll>
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        </AnimateOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featureKeys.map(({ key, icon }, i) => (
            <AnimateOnScroll key={key} delay={i * 0.1}>
              <FeatureCard
                icon={icon}
                title={t(`${key}.title`)}
                description={t(`${key}.description`)}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
