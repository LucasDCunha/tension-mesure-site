export const APP_NAME = "Peak Pull";
export const APP_VERSION = "1.0.0";
export const CONTACT_EMAIL = "contact@peakpull.org";
export const DOMAIN = "https://peakpull.org";

export const APP_STORE_URL = "#";
export const GOOGLE_PLAY_URL = "#";

export const FEATURE_ICONS = [
  "Bluetooth",
  "Users",
  "ArrowLeftRight",
  "LineChart",
  "WifiOff",
  "Globe",
  "FileSpreadsheet",
  "Cloud",
] as const;

export const SCREENSHOTS = [
  { src: "/screenshots/clients.png", key: "clients" },
  { src: "/screenshots/measure.png", key: "measure" },
  { src: "/screenshots/compare.png", key: "compare" },
  { src: "/screenshots/imbalance.png", key: "imbalance" },
  { src: "/screenshots/timeline.png", key: "timeline" },
] as const;

export const NAV_LINKS = [
  { key: "features", href: "/#features" },
  { key: "howItWorks", href: "/#how-it-works" },
  { key: "pricing", href: "/#pricing" },
  { key: "contact", href: "/contact" },
] as const;
