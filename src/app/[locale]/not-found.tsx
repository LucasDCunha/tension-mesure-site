import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { APP_NAME } from "@/lib/constants";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <Image
        src="/logo.png"
        alt={APP_NAME}
        width={64}
        height={64}
        className="rounded-xl"
      />
      <h1 className="mt-8 text-4xl font-bold text-foreground">404</h1>
      <p className="mt-2 text-xl font-semibold text-foreground">{t("title")}</p>
      <p className="mt-2 text-muted">{t("description")}</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        {t("backHome")}
      </Link>
    </div>
  );
}
