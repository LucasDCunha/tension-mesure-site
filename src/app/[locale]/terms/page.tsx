import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LegalSection } from "@/components/legal/LegalSection";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "PeakPull Terms of Service — Read our terms and conditions for using the app.",
  alternates: { canonical: "https://peakpull.org/terms" },
};

const sections = [
  { id: "acceptance", number: "1", title: "Acceptance of Terms" },
  { id: "description", number: "2", title: "Description of Service" },
  { id: "account", number: "3", title: "Account Responsibilities" },
  { id: "subscriptions", number: "4", title: "Subscriptions and Payments" },
  { id: "acceptable-use", number: "5", title: "Acceptable Use" },
  { id: "measurement", number: "6", title: "Measurement Disclaimer" },
  { id: "client-data", number: "7", title: "Client Data Responsibilities" },
  { id: "ip", number: "8", title: "Intellectual Property" },
  { id: "availability", number: "9", title: "Service Availability" },
  { id: "export", number: "10", title: "Data Export and Portability" },
  { id: "termination", number: "11", title: "Account Termination" },
  { id: "liability", number: "12", title: "Limitation of Liability" },
  { id: "changes", number: "13", title: "Changes to Terms" },
  { id: "contact", number: "14", title: "Contact" },
];

export default function TermsPage() {
  const t = useTranslations("terms");

  return (
    <LegalPageLayout
      title={t("title")}
      lastUpdated={t("lastUpdated")}
      icon="file"
      sections={sections}
    >
      <LegalSection id="acceptance" number="1" title="Acceptance of Terms">
        <p>
          By creating an account and using PeakPull (&quot;the app&quot;), you
          agree to these Terms of Service. If you do not agree, do not use the
          app.
        </p>
      </LegalSection>

      <LegalSection id="description" number="2" title="Description of Service">
        <p>
          PeakPull is a professional tool for personal trainers to measure and
          track client strength using Bluetooth Low Energy (BLE) compatible
          scales. The app allows you to record measurements, organize them by
          client, compare bilateral strength, and track progress over time.
        </p>
      </LegalSection>

      <LegalSection id="account" number="3" title="Account Responsibilities">
        <p>You are responsible for:</p>
        <ul>
          <li>Maintaining the confidentiality of your account credentials</li>
          <li>All activities that occur under your account</li>
          <li>Ensuring the accuracy of information you provide</li>
          <li>
            Notifying us immediately of any unauthorized use of your account
          </li>
        </ul>
      </LegalSection>

      <LegalSection
        id="subscriptions"
        number="4"
        title="Subscriptions and Payments"
      >
        <p>
          PeakPull offers a free tier and a paid Pro subscription. Subscriptions
          are managed through the Apple App Store or Google Play Store via
          RevenueCat. Subscription terms, pricing, and auto-renewal policies are
          governed by the respective app store. Refund requests must be directed
          to the app store where the purchase was made. We do not process
          payments directly.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" number="5" title="Acceptable Use">
        <p>
          You agree to use the app only for its intended purpose as a
          professional strength measurement tool. You agree not to:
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
      </LegalSection>

      <LegalSection
        id="measurement"
        number="6"
        title="Measurement Disclaimer"
      >
        <p>
          The app records measurements from BLE scales. While we strive for
          accuracy, measurement values depend on your hardware (BLE scale) and
          environmental conditions. PeakPull is not a medical device. We do not
          guarantee the accuracy of measurements and the app should not be used
          for medical diagnosis or treatment decisions. You are responsible for
          verifying measurement accuracy for your professional use.
        </p>
      </LegalSection>

      <LegalSection
        id="client-data"
        number="7"
        title="Client Data Responsibilities"
      >
        <p>
          If you store information about your clients (names, notes, measurement
          data), you are responsible for obtaining appropriate consent from your
          clients for storing and processing their data. You must comply with
          applicable data protection laws in your jurisdiction (including GDPR,
          LGPD, or other applicable regulations) regarding client information.
        </p>
      </LegalSection>

      <LegalSection id="ip" number="8" title="Intellectual Property">
        <p>
          The app, including its design, code, and content, is protected by
          copyright and other intellectual property laws. You may not copy,
          modify, distribute, or create derivative works based on the app
          without our written permission.
        </p>
      </LegalSection>

      <LegalSection
        id="availability"
        number="9"
        title="Service Availability and Offline Mode"
      >
        <p>
          We strive to maintain the app&apos;s availability but do not guarantee
          uninterrupted service. The app includes offline functionality that
          allows you to record measurements without an internet connection.
          Offline data is automatically synced when connectivity is restored. You
          may also manually sync or clear offline data from Settings. We may
          temporarily suspend service for maintenance, updates, or unforeseen
          circumstances.
        </p>
      </LegalSection>

      <LegalSection
        id="export"
        number="10"
        title="Data Export and Portability"
      >
        <p>
          You can export your data at any time using the Export feature in
          Settings. You retain ownership of the measurement data you create.
          Data is exported in CSV format for portability.
        </p>
      </LegalSection>

      <LegalSection id="termination" number="11" title="Account Termination">
        <p>
          You may delete your account at any time from the Profile tab. For
          security, account deletion requires verification via a code sent to
          your registered email address. We reserve the right to suspend or
          terminate accounts that violate these terms. Upon termination, all data
          associated with your account will be permanently deleted, including
          measurement data, client records, profile photos, and preferences.
        </p>
      </LegalSection>

      <LegalSection id="liability" number="12" title="Limitation of Liability">
        <p>
          To the maximum extent permitted by law, the app is provided &quot;as
          is&quot; without warranties of any kind. We are not liable for any
          indirect, incidental, or consequential damages arising from your use of
          the app, including but not limited to loss of data, inaccurate
          measurements, or service interruptions.
        </p>
      </LegalSection>

      <LegalSection id="changes" number="13" title="Changes to Terms">
        <p>
          We may update these Terms of Service from time to time. We will notify
          you of significant changes through the app. Continued use after
          changes constitutes acceptance of the updated terms.
        </p>
      </LegalSection>

      <LegalSection id="contact" number="14" title="Contact">
        <p>
          If you have questions about these Terms of Service, please contact us
          at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or through
          the in-app feedback feature.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
