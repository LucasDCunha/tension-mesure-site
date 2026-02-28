import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "PeakPull Terms of Service — Read our terms and conditions for using the app.",
  alternates: { canonical: "https://peakpull.org/terms" },
};

export default function TermsPage() {
  const t = useTranslations("terms");

  return (
    <LegalPageLayout title={t("title")} lastUpdated={t("lastUpdated")}>
      <h2>1. Acceptance of Terms</h2>
      <p>
        By creating an account and using PeakPull (&quot;the app&quot;), you
        agree to these Terms of Service. If you do not agree, do not use the
        app.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        PeakPull is a professional tool for personal trainers to measure and
        track client strength using Bluetooth Low Energy (BLE) compatible
        scales. The app allows you to record measurements, organize them by
        client, compare bilateral strength, and track progress over time.
      </p>

      <h2>3. Account Responsibilities</h2>
      <p>You are responsible for:</p>
      <ul>
        <li>Maintaining the confidentiality of your account credentials</li>
        <li>All activities that occur under your account</li>
        <li>Ensuring the accuracy of information you provide</li>
        <li>
          Notifying us immediately of any unauthorized use of your account
        </li>
      </ul>

      <h2>4. Subscriptions and Payments</h2>
      <p>
        PeakPull offers a free tier and a paid Pro subscription. Subscriptions
        are managed through the Apple App Store or Google Play Store via
        RevenueCat. Subscription terms, pricing, and auto-renewal policies are
        governed by the respective app store. Refund requests must be directed
        to the app store where the purchase was made. We do not process payments
        directly.
      </p>

      <h2>5. Acceptable Use</h2>
      <p>
        You agree to use the app only for its intended purpose as a professional
        strength measurement tool. You agree not to:
      </p>
      <ul>
        <li>
          Attempt to gain unauthorized access to other accounts or our systems
        </li>
        <li>Use the app for any illegal or unauthorized purpose</li>
        <li>Interfere with or disrupt the service</li>
        <li>Reverse engineer or decompile the app</li>
        <li>Use automated systems to access the app excessively</li>
      </ul>

      <h2>6. Measurement Disclaimer</h2>
      <p>
        The app records measurements from BLE scales. While we strive for
        accuracy, measurement values depend on your hardware (BLE scale) and
        environmental conditions. PeakPull is not a medical device. We do not
        guarantee the accuracy of measurements and the app should not be used
        for medical diagnosis or treatment decisions. You are responsible for
        verifying measurement accuracy for your professional use.
      </p>

      <h2>7. Client Data Responsibilities</h2>
      <p>
        If you store information about your clients (names, notes, measurement
        data), you are responsible for obtaining appropriate consent from your
        clients for storing and processing their data. You must comply with
        applicable data protection laws in your jurisdiction (including GDPR,
        LGPD, or other applicable regulations) regarding client information.
      </p>

      <h2>8. Intellectual Property</h2>
      <p>
        The app, including its design, code, and content, is protected by
        copyright and other intellectual property laws. You may not copy,
        modify, distribute, or create derivative works based on the app without
        our written permission.
      </p>

      <h2>9. Service Availability and Offline Mode</h2>
      <p>
        We strive to maintain the app&apos;s availability but do not guarantee
        uninterrupted service. The app includes offline functionality that
        allows you to record measurements without an internet connection.
        Offline data is automatically synced when connectivity is restored. You
        may also manually sync or clear offline data from Settings. We may
        temporarily suspend service for maintenance, updates, or unforeseen
        circumstances.
      </p>

      <h2>10. Data Export and Portability</h2>
      <p>
        You can export your data at any time using the Export feature in
        Settings. You retain ownership of the measurement data you create. Data
        is exported in CSV format for portability.
      </p>

      <h2>11. Account Termination</h2>
      <p>
        You may delete your account at any time from the Profile tab. For
        security, account deletion requires verification via a code sent to your
        registered email address. We reserve the right to suspend or terminate
        accounts that violate these terms. Upon termination, all data associated
        with your account will be permanently deleted, including measurement
        data, client records, profile photos, and preferences.
      </p>

      <h2>12. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, the app is provided &quot;as
        is&quot; without warranties of any kind. We are not liable for any
        indirect, incidental, or consequential damages arising from your use of
        the app, including but not limited to loss of data, inaccurate
        measurements, or service interruptions.
      </p>

      <h2>13. Changes to Terms</h2>
      <p>
        We may update these Terms of Service from time to time. We will notify
        you of significant changes through the app. Continued use after changes
        constitutes acceptance of the updated terms.
      </p>

      <h2>14. Contact</h2>
      <p>
        If you have questions about these Terms of Service, please contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or through the
        in-app feedback feature.
      </p>
    </LegalPageLayout>
  );
}
