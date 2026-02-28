import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "PeakPull Privacy Policy — Learn how we collect, use, and protect your data.",
  alternates: { canonical: "https://peakpull.org/privacy" },
};

export default function PrivacyPage() {
  const t = useTranslations("privacy");

  return (
    <LegalPageLayout title={t("title")} lastUpdated={t("lastUpdated")}>
      <h2>1. Introduction</h2>
      <p>
        PeakPull (&quot;we&quot;, &quot;our&quot;, or &quot;the app&quot;) is a
        mobile application designed for personal trainers to measure and track
        client strength using Bluetooth Low Energy (BLE) scales. This Privacy
        Policy explains how we collect, use, store, and protect your information
        when you use PeakPull.
      </p>

      <h2>2. Information We Collect</h2>

      <h3>Account Information</h3>
      <p>
        When you create an account, we collect your name, email address, and a
        securely hashed password. Your password is never stored in plain text —
        it is hashed using the Scrypt algorithm before storage. You may also
        provide an optional phone number.
      </p>

      <h3>Profile Photo</h3>
      <p>
        You may optionally upload a profile photo. Photos are stored securely in
        our cloud storage (Convex file storage). You can change or remove your
        photo at any time.
      </p>

      <h3>Measurement Data</h3>
      <p>
        The app records measurement sessions including: exercise names, peak and
        average weight values, session duration, body part and side indicators,
        notes, and the client organization you create. This data is stored on
        our secure cloud servers.
      </p>

      <h3>Client Information</h3>
      <p>
        You may store client names and notes within the app. You are responsible
        for obtaining appropriate consent from your clients before storing their
        information.
      </p>

      <h3>Device Information</h3>
      <p>
        When you connect a BLE scale, we store the device name and identifier
        locally on your phone to enable automatic reconnection. This information
        is not sent to our servers.
      </p>

      <h3>Push Notification Tokens</h3>
      <p>
        If you enable push notifications, we store your device push token to
        deliver session reminders, weekly digests, and app updates. You can
        manage notification preferences in Settings.
      </p>

      <h3>Subscription Information</h3>
      <p>
        If you subscribe to PeakPull Pro, subscription management is handled by
        the respective app store (Apple App Store or Google Play) and RevenueCat.
        We store your subscription status but do not have access to your payment
        details.
      </p>

      <h2>3. How We Use Your Information</h2>
      <p>We use your information to:</p>
      <ul>
        <li>Provide and maintain the app&apos;s functionality</li>
        <li>Authenticate your account and keep it secure</li>
        <li>Store and sync your measurement data across sessions</li>
        <li>
          Send email verification codes for sensitive operations (password
          reset, account deletion)
        </li>
        <li>Deliver push notifications based on your preferences</li>
        <li>
          Enable offline data storage and sync when connectivity returns
        </li>
        <li>Manage your subscription status</li>
      </ul>

      <h2>4. Data Storage and Security</h2>
      <p>
        Your data is stored securely on Convex cloud infrastructure.
        Authentication tokens are stored in your device&apos;s secure storage
        (Keychain on iOS, Keystore on Android). Profile photos are stored in
        Convex file storage with signed URLs. We use industry-standard
        encryption for data in transit (HTTPS/TLS). Offline data is stored
        locally using AsyncStorage and synced when connectivity is restored.
      </p>

      <h2>5. Third-Party Services</h2>
      <p>PeakPull uses the following third-party services:</p>
      <ul>
        <li>
          <strong>Convex</strong>: Cloud backend for data storage and real-time
          sync
        </li>
        <li>
          <strong>RevenueCat</strong>: Subscription and in-app purchase
          management
        </li>
        <li>
          <strong>Resend</strong>: Transactional email delivery (verification
          codes)
        </li>
        <li>
          <strong>Expo Push Notifications</strong>: Push notification delivery
        </li>
        <li>
          <strong>Sentry</strong>: Error monitoring and crash reporting (no
          personal data is intentionally sent; error context may include
          anonymized user IDs)
        </li>
      </ul>

      <h2>6. Bluetooth Permissions</h2>
      <p>
        The app requires Bluetooth permissions to communicate with BLE scales.
        Bluetooth is only used for receiving weight measurements from your
        paired scale. We do not use Bluetooth for location tracking or any
        purpose other than scale communication.
      </p>

      <h2>7. Data Sharing</h2>
      <p>
        We do not sell, trade, or share your personal data with third parties
        for marketing purposes. Your data is only shared with the service
        providers listed in Section 5, strictly for the purpose of operating the
        app.
      </p>

      <h2>8. Data Retention and Deletion</h2>
      <p>
        Your data is retained as long as your account is active. You can delete
        individual exercises or clients at any time. You can delete your entire
        account from the Profile tab. Account deletion requires email
        verification for security. Upon deletion, all your data is permanently
        removed from our servers, including account information, measurement
        data, client records, profile photos, and preferences.
      </p>

      <h2>9. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access your personal data through the app</li>
        <li>Export your data using the Export feature in Settings</li>
        <li>
          Correct your information (edit name, phone, photo in Profile)
        </li>
        <li>Delete your account and all associated data</li>
        <li>Manage push notification preferences</li>
        <li>Withdraw consent by deleting your account</li>
      </ul>

      <h2>10. Children&apos;s Privacy</h2>
      <p>
        PeakPull is intended for use by personal trainers and fitness
        professionals. We do not knowingly collect information from children
        under 16. If you believe a child has provided us with personal data,
        please contact us.
      </p>

      <h2>11. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you
        of significant changes through the app. Continued use of the app after
        changes constitutes acceptance of the updated policy.
      </p>

      <h2>12. Contact</h2>
      <p>
        If you have questions about this Privacy Policy or your data, please
        contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or through the
        in-app feedback feature.
      </p>
    </LegalPageLayout>
  );
}
