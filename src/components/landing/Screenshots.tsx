"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SCREENSHOTS } from "@/lib/constants";
import Image from "next/image";

export function Screenshots() {
  const t = useTranslations("screenshots");

  return (
    <section id="screenshots" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      </div>

      <div className="mt-12 flex gap-6 overflow-x-auto px-8 pb-8 snap-x snap-mandatory scrollbar-hide">
        {/* Left spacer for centering */}
        <div className="flex-shrink-0 w-4 lg:w-[calc((100vw-1280px)/2+1.5rem)]" />

        {SCREENSHOTS.map((screenshot) => (
          <div
            key={screenshot.key}
            className="snap-center flex-shrink-0 w-[280px] sm:w-[320px]"
          >
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={screenshot.src}
                alt={t(screenshot.key)}
                width={2064}
                height={2752}
                className="h-auto w-full"
              />
            </div>
          </div>
        ))}

        {/* Right spacer */}
        <div className="flex-shrink-0 w-4 lg:w-[calc((100vw-1280px)/2+1.5rem)]" />
      </div>
    </section>
  );
}
