import { useTranslations } from "next-intl";
import { StoreBadge } from "@/components/ui/StoreBadge";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function CtaSection() {
  const t = useTranslations("cta");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-dark py-20 lg:py-28">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <AnimateOnScroll>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-lg text-white/80">{t("subtitle")}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <StoreBadge
              store="apple"
              href={APP_STORE_URL}
              label={t("appStore")}
              variant="light"
            />
            <StoreBadge
              store="google"
              href={GOOGLE_PLAY_URL}
              label={t("googlePlay")}
              variant="light"
            />
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
