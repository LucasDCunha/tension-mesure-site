import { Apple } from "lucide-react";

interface StoreBadgeProps {
  store: "apple" | "google";
  href: string;
  label: string;
  variant?: "dark" | "light";
}

export function StoreBadge({
  store,
  href,
  label,
  variant = "dark",
}: StoreBadgeProps) {
  const isDark = variant === "dark";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-xl px-5 py-3 text-left transition-all hover:scale-105 ${
        isDark
          ? "bg-gray-900 text-white hover:bg-gray-800"
          : "bg-white text-gray-900 hover:bg-gray-100"
      }`}
    >
      {store === "apple" ? (
        <Apple size={28} />
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="currentColor"
        >
          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 0 1 0 1.38l-2.302 2.302L15.196 12l2.502-2.492zM5.864 1.458L16.8 7.791l-2.302 2.302-8.634-8.635z" />
        </svg>
      )}
      <div>
        <div className="text-[10px] font-medium opacity-80">
          {store === "apple" ? "Download on the" : "GET IT ON"}
        </div>
        <div className="text-sm font-semibold leading-tight">{label}</div>
      </div>
    </a>
  );
}
