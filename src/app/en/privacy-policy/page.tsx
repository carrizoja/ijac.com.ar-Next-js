import { Metadata } from 'next';
import { getSeoAlternates } from '@/i18n/seo';
import { formatLegalDate, legalLastUpdated } from '@/i18n/legal';
import { BackButton } from '../../components/BackButton';
import { CONSENT_ACCEPTED, CONSENT_REJECTED, CONSENT_STORAGE_KEY } from '../../lib/consent';
import { footerContent } from '@/i18n/chrome/footer';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy and personal data processing at iJAC IT Solutions',
  // Noindex, paired with the Spanish policy: without its own alternates this
  // page inherits the English layout's and claims the home page as canonical.
  alternates: getSeoAlternates('/politica-de-privacidad', 'en'),
  robots: {
    index: false,
    follow: false,
  },
};

const codeClass = 'text-sm bg-gray-100 dark:bg-neutral-700 px-1 rounded';

/**
 * English translation of src/app/(es)/politica-de-privacidad/page.tsx.
 * Keep both pages in step: same sections, same facts.
 */
export default function EnglishPrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-balance">
            Privacy Policy
          </h1>

          <div className="max-w-[60ch] text-pretty">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              <strong>Last updated:</strong> {formatLegalDate(legalLastUpdated.privacy, 'en')}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                1. Information We Collect
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                At iJAC IT Solutions we collect information that you provide to us directly and
                data that is generated automatically when you use our services.
              </p>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Information You Provide Directly:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>Contact details (name, email, phone)</li>
                <li>Business information</li>
                <li>Messages and inquiries you send</li>
                <li>Service preferences</li>
              </ul>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Messages sent through the contact form are processed by Web3Forms, an external service that delivers them by email to iJac IT Solutions.
              </p>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Information Collected Automatically:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Browsing data (Google Analytics)</li>
                <li>IP address and approximate location</li>
                <li>Device and browser type</li>
                <li>Pages visited and time spent on them</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                2. How We Use Your Information
              </h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Answering your inquiries and providing support</li>
                <li>Providing quotes and tailored services</li>
                <li>Improving our services and website</li>
                <li>Sending relevant communications (with your consent)</li>
                <li>Complying with legal obligations</li>
                <li>Preventing fraud and ensuring security</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                3. Use of Google Analytics
              </h2>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-4">
                <p className="text-yellow-800 dark:text-yellow-300">
                  <strong>Important:</strong> We use Google Analytics to analyze traffic to our website.
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Google Analytics collects anonymous information about how visitors use our website, including:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>Pages visited and session length</li>
                <li>Approximate geographic location</li>
                <li>Device and browser used</li>
                <li>Traffic source (how you reached the site)</li>
              </ul>
              <p className="text-gray-700 dark:text-gray-300">
                You can opt out of Google Analytics here:
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer"
                   title="Download the browser add-on that disables Google Analytics"
                   className="text-brand-link hover:text-brand-link-hover dark:text-brand-green dark:hover:text-brand-green-hover underline ml-1">
                  Google Analytics Opt-out
                </a>
              </p>
            </section>

            {/*
              Describes the shipped consent behavior (src/app/lib/consent.ts,
              CookieConsent, the footer control). Keep it in step with that code
              and with the Spanish policy. Factual description, not legal advice:
              the final wording is for the site owner to review.
            */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                4. Cookies and Consent
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                This site uses Google Analytics 4 (measurement ID G-8NYPRQK16F) with Google Consent Mode v2
                in advanced mode. Measurement depends on the choice you make in the cookie notice.
              </p>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Default state and what is enabled:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>
                  When any page loads, all storage is denied by default:{' '}
                  <code className={codeClass}>analytics_storage</code>, <code className={codeClass}>ad_storage</code>, <code className={codeClass}>ad_user_data</code> and <code className={codeClass}>ad_personalization</code>.
                </li>
                <li>
                  If you accept, only <code className={codeClass}>analytics_storage</code> is granted.{' '}
                  <code className={codeClass}>ad_storage</code>, <code className={codeClass}>ad_user_data</code> and <code className={codeClass}>ad_personalization</code> stay
                  declared as denied and are never granted.
                </li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Analytics cookies:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>
                  The Google Analytics cookies <code className={codeClass}>_ga</code> and <code className={codeClass}>_ga_*</code> are written only after
                  you accept.
                </li>
                <li>
                  If you decline, or withdraw consent you had given, those cookies are deleted from your
                  browser.
                </li>
              </ul>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-4">
                <p className="text-yellow-800 dark:text-yellow-300">
                  <strong>If you decline:</strong> Google Analytics still receives signals without cookies
                  (&quot;cookieless pings&quot;). They report that a page was visited, with the technical data
                  the browser sends on any connection (such as the IP address, the browser type and the
                  referring page), but without the <code className={codeClass}>_ga</code> cookies that let the same browser be recognized
                  across visits.
                </p>
              </div>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">How to change your choice:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-4">
                <li>
                  Until you choose, the cookie notice appears as you browse the site, with options to
                  accept or decline.
                </li>
                <li>
                  At any time you can use the &quot;{footerContent.en.cookieSettingsLabel}&quot; control at the
                  bottom of every page (&quot;{footerContent.es.cookieSettingsLabel}&quot; on the Spanish pages).
                  It withdraws consent, deletes the analytics cookies and shows the notice again so you can
                  choose again.
                </li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">Where your choice is stored:</h3>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>
                  In your browser&apos;s local storage (localStorage), under the keys{' '}
                  <code className={codeClass}>{CONSENT_STORAGE_KEY}</code> (value <code className={codeClass}>{CONSENT_ACCEPTED}</code> or <code className={codeClass}>{CONSENT_REJECTED}</code>) and{' '}
                  <code className={codeClass}>{`${CONSENT_STORAGE_KEY}-date`}</code> (date of the choice). This data is not sent to
                  our servers.
                </li>
                <li>
                  If you clear the site&apos;s data in your browser, the choice is lost and the notice appears
                  again.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                5. Your Rights
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Under Argentina&apos;s Personal Data Protection Law 25,326, you have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li><strong>Access:</strong> Know what data we hold about you</li>
                <li><strong>Rectification:</strong> Correct inaccurate or incomplete data</li>
                <li><strong>Erasure:</strong> Request the deletion of your data</li>
                <li><strong>Objection:</strong> Object to the processing of your data</li>
                <li><strong>Portability:</strong> Obtain a copy of your data</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                6. Data Security
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                We apply appropriate technical and organizational security measures to protect your personal data:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>SSL/TLS encryption for data in transit</li>
                <li>Restricted access to personal information</li>
                <li>Data backup and recovery</li>
                <li>Regular security audits</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                7. Data Retention
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We keep your personal data only for as long as needed to fulfill the purposes
                for which it was collected, including legal, accounting or reporting obligations.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                8. Privacy Contact
              </h2>
              <div className="bg-gray-50 dark:bg-neutral-700 p-6 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  To exercise your rights or ask about privacy, contact us:
                </p>
                <div className="space-y-2 text-gray-700 dark:text-gray-300">
                  <p><strong>Email:</strong> jose.carrizo@ijac.com.ar</p>
                  <p><strong>Location:</strong> Almagro, Buenos Aires, Argentina</p>
                  <p><strong>WhatsApp:</strong> +54 9 11 3086-2409</p>
                </div>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-600">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 text-balance">
                © {new Date().getFullYear()} iJAC IT Solutions. All rights reserved.
              </p>
              <BackButton locale="en" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
