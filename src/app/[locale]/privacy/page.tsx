import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Peak Pull Privacy Policy — Learn how we collect, use, and protect your data.",
  alternates: { canonical: "https://peakpull.org/privacy" },
};

export default function PrivacyPage() {
  const t = useTranslations("privacy");

  return (
    <LegalPageLayout title={t("title")} lastUpdated={t("lastUpdated")}>
      <p>
        <strong>Important:</strong> This privacy policy is a draft and should be
        reviewed by a qualified legal professional before being relied upon.
      </p>

      <h2>1. Introduction</h2>
      <p>
        Peak Pull (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates
        the Peak Pull mobile application (the &quot;App&quot;). This Privacy
        Policy explains how we collect, use, disclose, and safeguard your
        information when you use our App.
      </p>

      <h2>2. Information We Collect</h2>

      <h3>2.1 Account Information</h3>
      <p>
        When you create an account, we collect your name, email address, and
        phone number (optional).
      </p>

      <h3>2.2 Client Data</h3>
      <p>
        As a personal trainer using the App, you may enter data about your
        clients, including names, measurement data (peak force readings), exercise
        history, and notes. You are responsible for obtaining appropriate consent
        from your clients before entering their data.
      </p>

      <h3>2.3 Bluetooth / BLE Device Data</h3>
      <p>
        The App connects to Bluetooth Low Energy (BLE) scales to collect force
        measurement data. This includes peak force readings (in kg or lbs),
        device identifiers of connected scales, and connection timestamps.
      </p>

      <h3>2.4 Usage and Device Information</h3>
      <p>
        We automatically collect certain information about your device and how
        you interact with the App, including device type and operating system,
        app version, language preference, crash reports and performance data, and
        general usage analytics.
      </p>

      <h2>3. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Provide, maintain, and improve the App</li>
        <li>Store and synchronize your data across devices (Cloud Sync)</li>
        <li>Enable offline functionality and data backup</li>
        <li>Send you session reminders and weekly summaries (if enabled)</li>
        <li>Respond to your inquiries and provide customer support</li>
        <li>Analyze usage patterns to improve the App experience</li>
      </ul>

      <h2>4. Data Storage and Security</h2>
      <p>
        Your data is stored securely using industry-standard encryption both in
        transit and at rest. When Cloud Sync is enabled, your data is backed up
        to secure cloud servers. We implement appropriate technical and
        organizational measures to protect your personal data against
        unauthorized access, alteration, disclosure, or destruction.
      </p>

      <h2>5. Data Sharing</h2>
      <p>We do not sell your personal data or your clients&apos; measurement data. We may share information with:</p>
      <ul>
        <li>
          <strong>Cloud infrastructure providers</strong> — to store and sync
          your data
        </li>
        <li>
          <strong>Analytics services</strong> — to understand app usage (anonymized
          data only)
        </li>
        <li>
          <strong>Legal requirements</strong> — when required by law or to protect
          our rights
        </li>
      </ul>

      <h2>6. Your Rights</h2>
      <p>
        Depending on your location, you may have the right to:
      </p>
      <ul>
        <li>Access the personal data we hold about you</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your data</li>
        <li>Export your data in a portable format (CSV export)</li>
        <li>Withdraw consent for data processing</li>
        <li>Object to certain data processing activities</li>
      </ul>
      <p>
        To exercise any of these rights, please contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>7. Children&apos;s Privacy</h2>
      <p>
        The App is not intended for use by individuals under the age of 16. We
        do not knowingly collect personal information from children under 16.
      </p>

      <h2>8. International Data Transfers</h2>
      <p>
        Your information may be transferred to and processed in countries other
        than your country of residence. We ensure that appropriate safeguards
        are in place in accordance with applicable data protection laws,
        including GDPR for users in the European Economic Area.
      </p>

      <h2>9. Data Retention</h2>
      <p>
        We retain your data for as long as your account is active or as needed
        to provide the services. You may delete your account and associated data
        at any time through the App settings or by contacting us.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you
        of any material changes through the App or via email. Your continued use
        of the App after changes constitutes acceptance of the updated policy.
      </p>

      <h2>11. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us
        at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPageLayout>
  );
}
