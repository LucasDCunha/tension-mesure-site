"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("language");

  const switchTo = locale === "en" ? "pt" : "en";

  function handleSwitch() {
    router.replace(pathname, { locale: switchTo });
  }

  return (
    <button
      onClick={handleSwitch}
      className="flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary"
      aria-label={`Switch to ${t(switchTo)}`}
    >
      <Globe size={16} />
      <span>{t(switchTo)}</span>
    </button>
  );
}
