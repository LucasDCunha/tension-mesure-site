import { Link } from "@/i18n/navigation";
import { ArrowLeft, Shield, FileText } from "lucide-react";

interface LegalSection {
  id: string;
  number: string;
  title: string;
}

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  icon?: "shield" | "file";
  sections: LegalSection[];
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  icon = "file",
  sections,
  children,
}: LegalPageLayoutProps) {
  const Icon = icon === "shield" ? Shield : FileText;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary-dark pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
              <Icon size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h1>
              <p className="mt-1 text-sm text-white/60">{lastUpdated}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex gap-12">
          {/* Sticky Table of Contents — desktop only */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <nav className="sticky top-24">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                On this page
              </p>
              <ul className="mt-4 space-y-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-2 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white hover:text-primary hover:shadow-sm"
                    >
                      <span className="text-xs font-medium text-primary/50">
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Content */}
          <div className="min-w-0 flex-1 space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
