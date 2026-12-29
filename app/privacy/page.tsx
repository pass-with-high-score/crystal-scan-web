import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — QR Code Scanner - No Ads (Crystal Scan) | NQM Innovation Lab",
  description:
    "Privacy Policy for QR Code Scanner - No Ads (Crystal Scan, package app.pwhs.crystalscan), developed and published by NQM Innovation Lab.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-4xl mx-auto py-12 px-6">
        <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline mb-8 inline-block">
          ← Back to Home
        </Link>
        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-6">Last Updated: December 29, 2026</p>

        <div className="mb-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5 text-sm text-zinc-700 dark:text-zinc-300 space-y-1.5">
          <p>
            <strong>App Name (Google Play):</strong> QR Code Scanner - No Ads (also known as Crystal Scan)
          </p>
          <p>
            <strong>Package ID:</strong> <code>app.pwhs.crystalscan</code>
          </p>
          <p>
            <strong>Developer / Entity:</strong> NQM Innovation Lab
          </p>
          <p>
            <strong>Developer Website:</strong>{" "}
            <a href="https://pwhs.app" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
              https://pwhs.app
            </a>{" "}
            |{" "}
            <a href="https://crystalscan.pwhs.app" className="text-blue-600 dark:text-blue-400 hover:underline">
              https://crystalscan.pwhs.app
            </a>
          </p>
          <p>
            <strong>Contact Email:</strong>{" "}
            <a href="mailto:nguyenquangminh570@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
              nguyenquangminh570@gmail.com
            </a>
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <strong>NQM Innovation Lab</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) develops and publishes the Android mobile application{" "}
            <strong>QR Code Scanner - No Ads</strong>, also branded as <strong>Crystal Scan</strong> (Android package ID:{" "}
            <code>app.pwhs.crystalscan</code>, referred to as &quot;the App&quot;). We are committed to protecting your privacy. This Privacy Policy explains what information is processed when you use the App, how it is handled, and how you can contact NQM Innovation Lab with any privacy questions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Data Handled On-Device &amp; Permissions</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
            <strong>Privacy-First &amp; Ad-Free:</strong> QR Code Scanner - No Ads (Crystal Scan) does not require user accounts, does not display advertisements, and does not sell your personal information.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-600 dark:text-zinc-400">
            <li>
              <strong>Local Storage:</strong> All your scan history, favorites, folders, OCR history, and generated QR codes are stored locally on your device. Scanned QR code and barcode contents are never uploaded to NQM Innovation Lab servers.
            </li>
            <li>
              <strong>Camera Access:</strong> Camera permission is used solely for scanning QR codes, barcodes, and text in real time on your device. Camera frames are processed locally and are not stored or transmitted.
            </li>
            <li>
              <strong>Photos / Gallery Access:</strong> Accessed only when you explicitly choose an image from your device to decode or when you save a generated QR code to your gallery.
            </li>
            <li>
              <strong>Notifications:</strong> Used for optional local reminders and service announcements. You can disable notifications at any time in the App settings or your Android system settings.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Data Usage</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Information decoded or created in QR Code Scanner - No Ads (Crystal Scan) — such as URLs, Wi-Fi credentials, contact cards, or product barcodes — remains on your device unless you explicitly choose to open a link or share it through Android&apos;s system share sheet.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Third-Party Services</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
            NQM Innovation Lab does not sell or rent your data, and the App contains <strong>no third-party advertising SDKs</strong>. To maintain app reliability, process optional upgrades, and deliver updates, the App integrates the following Google services:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-600 dark:text-zinc-400">
            <li>
              <strong>Google Play Billing:</strong> Processes optional in-app purchases and subscriptions (&quot;Crystal Pro&quot;). All payment details are handled directly by Google Play; NQM Innovation Lab does not receive or store your credit card or banking information.
            </li>
            <li>
              <strong>Google Firebase (Analytics, Crashlytics, Remote Config, Cloud Messaging):</strong> Used to monitor app stability, diagnose crashes, understand aggregated feature usage (without recording scanned content), fetch configuration flags, and deliver topic-based notifications. Data processed by Google is governed by{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Google&apos;s Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://firebase.google.com/support/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Firebase Privacy &amp; Security
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Data Retention &amp; Deletion</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Because scan history and generated codes are stored locally on your device, you have full control over them. You can delete individual items inside the App or clear all local data at any time via Android Settings &gt; Apps &gt; QR Code Scanner - No Ads (Crystal Scan) &gt; Storage &gt; Clear storage, or by uninstalling the App. For any data inquiries, contact us at{" "}
            <a href="mailto:nguyenquangminh570@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
              nguyenquangminh570@gmail.com
            </a>
            .
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Children&apos;s Privacy</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            The App does not knowingly collect personally identifiable information from children under 13 (or the applicable age of digital consent in your jurisdiction). If you believe a child has provided personal information to us, please contact us so we can promptly address it.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Changes to This Policy</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            NQM Innovation Lab may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated &quot;Last Updated&quot; date.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">8. Contact Us</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
            If you have any questions, concerns, or requests regarding this Privacy Policy or the{" "}
            <strong>QR Code Scanner - No Ads (Crystal Scan)</strong> application, please contact the developer:
          </p>
          <ul className="list-none space-y-1 text-zinc-600 dark:text-zinc-400">
            <li>
              <strong>Developer:</strong> NQM Innovation Lab
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:nguyenquangminh570@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                nguyenquangminh570@gmail.com
              </a>
            </li>
            <li>
              <strong>Website:</strong>{" "}
              <a href="https://pwhs.app" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                https://pwhs.app
              </a>
            </li>
          </ul>
        </section>

        <footer className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-zinc-500 dark:text-zinc-400">
          © 2026 NQM Innovation Lab. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
