import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Peak Pull Terms of Service — Read our terms and conditions for using the app.",
  alternates: { canonical: "https://peakpull.org/terms" },
};

export default function TermsPage() {
  const t = useTranslations("terms");

  return (
    <LegalPageLayout title={t("title")} lastUpdated={t("lastUpdated")}>
      <p>
        <strong>Important:</strong> These terms of service are a draft and
        should be reviewed by a qualified legal professional before being relied
        upon.
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By downloading, installing, or using the Peak Pull mobile application
        (the &quot;App&quot;), you agree to be bound by these Terms of Service
        (&quot;Terms&quot;). If you do not agree to these Terms, do not use the
        App.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        Peak Pull is a strength measurement application designed for personal
        trainers. The App connects to Bluetooth Low Energy (BLE) scales to
        measure clients&apos; peak force during exercises, track progress, detect
        left/right muscle imbalances, and manage client data.
      </p>

      <h2>3. Account Registration</h2>
      <p>
        To use the App, you must create an account with accurate and complete
        information. You are responsible for maintaining the confidentiality of
        your account credentials and for all activities that occur under your
        account.
      </p>

      <h2>4. Subscription and Billing</h2>
      <p>The App offers the following tiers:</p>
      <ul>
        <li>
          <strong>Free</strong> — Limited number of clients and exercises per
          client, with basic measurement features
        </li>
        <li>
          <strong>Pro</strong> — Unlimited clients and exercises, advanced
          analytics, data export, cloud sync, and priority support
        </li>
      </ul>
      <p>
        Pro subscriptions are billed through your app store (Apple App Store or
        Google Play). Subscriptions renew automatically unless cancelled at
        least 24 hours before the end of the current billing period.
        Cancellation does not entitle you to a refund for the current billing
        period.
      </p>

      <h2>5. Acceptable Use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>
          Use the App for any unlawful purpose or in violation of these Terms
        </li>
        <li>
          Attempt to reverse-engineer, decompile, or disassemble the App
        </li>
        <li>
          Interfere with or disrupt the App&apos;s functionality or servers
        </li>
        <li>Upload malicious code or attempt to gain unauthorized access</li>
        <li>Use the App to store data that violates third-party rights</li>
      </ul>

      <h2>6. Intellectual Property</h2>
      <p>
        The App, including its design, code, features, and content, is owned by
        Peak Pull and protected by intellectual property laws. You retain
        ownership of the data you enter into the App (client data, measurements,
        notes).
      </p>

      <h2>7. Client Data Responsibility</h2>
      <p>
        As a personal trainer using the App, you acknowledge that:
      </p>
      <ul>
        <li>
          You are responsible for obtaining appropriate consent from your clients
          before entering their personal data and measurements into the App
        </li>
        <li>
          You must comply with applicable data protection laws regarding your
          clients&apos; data
        </li>
        <li>
          You are responsible for the accuracy of client data you enter
        </li>
        <li>
          You should inform your clients about how their data is being stored
          and used
        </li>
      </ul>

      <h2>8. BLE Device Compatibility</h2>
      <p>
        The App is designed to work with Bluetooth Low Energy (BLE) compatible
        scales. We do not manufacture, sell, or warranty any third-party
        hardware. Measurement accuracy depends on the quality and calibration of
        your BLE scale. We are not responsible for inaccurate readings from
        third-party devices.
      </p>

      <h2>9. Disclaimer of Warranties</h2>
      <p>
        THE APP IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;
        WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. We do not
        warrant that the App will be uninterrupted, error-free, or free of
        harmful components. The App is not a medical device and should not be
        used for medical diagnosis or treatment decisions.
      </p>

      <h2>10. Limitation of Liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, PEAK PULL SHALL NOT BE LIABLE
        FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
        DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF DATA, LOSS OF PROFITS, OR
        BUSINESS INTERRUPTION, ARISING OUT OF OR RELATED TO YOUR USE OF THE
        APP.
      </p>

      <h2>11. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless Peak Pull from any claims,
        damages, or expenses arising from your use of the App, your violation of
        these Terms, or your violation of any third-party rights.
      </p>

      <h2>12. Termination</h2>
      <p>
        We may suspend or terminate your access to the App at any time for
        violation of these Terms. Upon termination, you may request export of
        your data within 30 days. After that period, your data may be deleted.
      </p>

      <h2>13. Governing Law</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the
        laws of Brazil, without regard to its conflict of law provisions.
      </p>

      <h2>14. Changes to Terms</h2>
      <p>
        We reserve the right to modify these Terms at any time. We will notify
        you of material changes through the App or via email. Your continued use
        of the App after changes constitutes acceptance of the updated Terms.
      </p>

      <h2>15. Contact</h2>
      <p>
        If you have any questions about these Terms, please contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPageLayout>
  );
}
