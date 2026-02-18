import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { CONTACT_EMAIL } from "@/lib/constants";
import { Mail, ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Peak Pull team. Questions, feedback, or partnership inquiries welcome.",
  alternates: { canonical: "https://peakpull.org/contact" },
};

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mt-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-lightest">
            <Mail size={28} className="text-primary" />
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>

          <p className="mt-4 text-lg text-muted">{t("subtitle")}</p>

          <div className="mt-10 rounded-2xl border border-border bg-gray-50 p-8">
            <p className="text-sm text-muted">{t("emailLabel")}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-2 inline-block text-2xl font-semibold text-primary transition-colors hover:text-primary-dark"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <p className="mt-6 text-sm text-muted">{t("responseTime")}</p>
        </div>
      </div>
    </div>
  );
}
