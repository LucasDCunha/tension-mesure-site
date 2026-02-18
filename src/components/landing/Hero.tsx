import { useTranslations } from "next-intl";
import Image from "next/image";
import { StoreBadge } from "@/components/ui/StoreBadge";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-primary-lightest/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block rounded-full bg-primary-lightest px-4 py-1.5 text-sm font-semibold text-primary">
              {t("overline")}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {t("title")}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted lg:text-xl">
              {t("subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              <StoreBadge
                store="apple"
                href={APP_STORE_URL}
                label={t("appStore")}
              />
              <StoreBadge
                store="google"
                href={GOOGLE_PLAY_URL}
                label={t("googlePlay")}
              />
            </div>

            <p className="mt-4 text-sm text-muted">{t("comingSoon")}</p>
          </div>

          {/* Hero image */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
              <div className="w-[280px] overflow-hidden rounded-2xl shadow-2xl lg:w-[320px]">
                <Image
                  src="/screenshots/clients.png"
                  alt="Peak Pull client management screen"
                  width={2064}
                  height={2752}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
