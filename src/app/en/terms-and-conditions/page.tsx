import { Metadata } from 'next';
import { getSeoAlternates } from '@/i18n/seo';
import { formatLegalDate, legalLastUpdated } from '@/i18n/legal';
import { BackButton } from '../../components/BackButton';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms and conditions of use of the iJAC IT Solutions website',
  // Noindex, paired with the Spanish terms: without its own alternates this
  // page inherits the English layout's and claims the home page as canonical.
  alternates: getSeoAlternates('/terminos-y-condiciones', 'en'),
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * English translation of src/app/(es)/terminos-y-condiciones/page.tsx.
 * Keep both pages in step: same sections, same facts.
 */
export default function EnglishTerms() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-balance">
            Terms and Conditions
          </h1>

          <div className="max-w-[60ch] text-pretty">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              <strong>Last updated:</strong> {formatLegalDate(legalLastUpdated.terms, 'en')}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                1. General Information
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                These terms and conditions govern the use of the website of <strong>iJAC IT Solutions</strong>{' '}
                (hereinafter, &ldquo;the Company&rdquo;), located in Almagro, Buenos Aires, Argentina.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                By accessing and using this website, you agree to comply with these terms and conditions.
                If you do not agree with any of these terms, you must not use this website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                2. Services Offered
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                iJAC IT Solutions offers IT consulting, web development, mobile applications
                and technology solutions for businesses.
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>Web and mobile application development</li>
                <li>Information technology consulting</li>
                <li>Specialized technical support</li>
                <li>E-commerce solutions</li>
                <li>Hosting and maintenance services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                3. Use of Cookies
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                This website uses cookies to improve the user experience and analyze web traffic.
              </p>
              <div className="bg-brand-purple-soft dark:bg-brand-purple/20 p-4 rounded-lg mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Types of cookies we use:</h3>
                <ul className="list-disc list-inside text-brand-purple dark:text-brand-purple-light space-y-1">
                  <li><strong>Essential cookies:</strong> Required for the site&apos;s basic operation</li>
                  <li><strong>Analytics cookies:</strong> Google Analytics, to improve our services</li>
                  <li><strong>Preference cookies:</strong> Remember your settings</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                4. Privacy and Data Protection
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                We respect your privacy and comply with Argentina&apos;s personal data protection law
                (Law 25,326) and international best practices.
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                <li>We do not share personal information with third parties without consent</li>
                <li>We use appropriate security measures to protect your data</li>
                <li>You can request the deletion of your data at any time</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                5. Intellectual Property
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                All content on this website, including text, graphics, logos, images and software,
                is the property of iJAC IT Solutions and is protected by Argentine and international intellectual property laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                6. Limitation of Liability
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                iJAC IT Solutions shall not be liable for direct, indirect, incidental or consequential damages
                that may arise from the use of this website or of the services provided.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                7. Changes
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We reserve the right to modify these terms and conditions at any time.
                Changes take effect immediately upon publication on the website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                8. Contact
              </h2>
              <div className="bg-gray-50 dark:bg-neutral-700 p-6 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  If you have questions about these terms and conditions, you can contact us:
                </p>
                <div className="space-y-2 text-gray-700 dark:text-gray-300">
                  <p><strong>Email:</strong> jose.carrizo@ijac.com.ar</p>
                  <p><strong>Location:</strong> Almagro, Buenos Aires, Argentina</p>
                  <p><strong>WhatsApp:</strong> +54 9 11 3086-2409</p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-balance">
                9. Governing Law
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                These terms and conditions are governed by the laws of the Argentine Republic.
                Any dispute will be resolved in the competent courts of Buenos Aires, Argentina.
              </p>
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
