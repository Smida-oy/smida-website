import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white px-6 py-14 sm:py-20">
      <div className="max-w-[680px] mx-auto">

        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-black/35 hover:text-black/60 transition-colors mb-12 tracking-wide"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M9 3L4 7L9 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          smida.co
        </Link>

        {/* Document header */}
        <header className="border-b border-black/10 pb-8 mb-10">
          <h1
            className="text-[28px] font-semibold text-black mb-3"
            style={{ letterSpacing: "-0.02em" }}
          >
            Privacy Policy
          </h1>
          <p className="text-sm text-black/45 tracking-wide">
            Smida Oy&nbsp;&nbsp;&middot;&nbsp;&nbsp;Effective from 27 April 2026&nbsp;&nbsp;&middot;&nbsp;&nbsp;Version 1.0
          </p>
        </header>

        {/* Body */}
        <div className="space-y-10 text-[15px] leading-[1.75] text-black/75">

          {/* 1 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-4">
              1. Data controller
            </h2>
            <p className="text-black/80">
              Smida Oy<br />
              Business ID: 3620206-9<br />
              Albertinkatu 44<br />
              00180 Helsinki<br />
              Finland<br />
              Email: contact@smida.co<br />
              Website: smida.co
            </p>
            <p className="mt-4">
              For questions regarding data protection, please contact us at the email address above.
            </p>
          </section>

          <div className="border-t border-black/8" />

          {/* 2 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-4">
              2. Overview
            </h2>
            <p>
              This privacy policy describes what personal data we process regarding client company contact persons, contact form submissions, and website visitors, and on what legal basis.
            </p>
          </section>

          <div className="border-t border-black/8" />

          {/* 3 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-2">
              3. Personal data processed by register
            </h2>
            <p className="mb-8">We process personal data in three registers, described below.</p>

            {/* Register 1 */}
            <div className="mb-10">
              <h3 className="text-[15px] font-semibold text-black mb-3">
                Register 1: Client, prospect, and marketing register
              </h3>
              <p className="mb-5">
                We process contact information of existing and potential client companies for client relationship management, service delivery, sales, and marketing purposes.
              </p>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-2">Data processed</h4>
              <ul className="list-disc list-outside ml-5 space-y-1 mb-6 text-black/70">
                <li>Name and title / role (e.g., CEO, CFO)</li>
                <li>Work email address and phone number</li>
                <li>Employer company and business ID</li>
                <li>Contract and billing information (for clients, e.g., service tier, contract period)</li>
                <li>Client relationship data (e.g., service usage history)</li>
                <li>For prospects: publicly available data or data collected through contact (e.g., LinkedIn profile, company website contact details)</li>
              </ul>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-3">Purpose and legal basis</h4>
              <table className="w-full text-sm border-collapse mb-4">
                <thead>
                  <tr className="border-b border-black/15">
                    <th className="text-left py-2.5 pr-6 font-semibold text-black/55 text-xs tracking-wide">Purpose</th>
                    <th className="text-left py-2.5 font-semibold text-black/55 text-xs tracking-wide">Legal basis (GDPR Art. 6)</th>
                  </tr>
                </thead>
                <tbody className="text-black/70">
                  <tr className="border-b border-black/8">
                    <td className="py-2.5 pr-6 align-top">Performance of service agreement and active client relationship management</td>
                    <td className="py-2.5 align-top">Performance of contract (6(1)(b))</td>
                  </tr>
                  <tr className="border-b border-black/8">
                    <td className="py-2.5 pr-6 align-top">B2B sales, new client acquisition, and marketing communications</td>
                    <td className="py-2.5 align-top">Legitimate interest (6(1)(f))</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-6 align-top">Legal obligations (e.g., accounting record retention)</td>
                    <td className="py-2.5 align-top">Legal obligation (6(1)(c))</td>
                  </tr>
                </tbody>
              </table>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-2">Retention period</h4>
              <p className="text-sm text-black/65">
                <span className="font-medium text-black/75">Clients:</span> Contact information is retained for the duration of the active client relationship. Contract and billing data is retained for 6 years after the end of the financial year, as required by Finnish accounting law.
              </p>
              <p className="text-sm text-black/65 mt-1">
                <span className="font-medium text-black/75">Prospects:</span> Data is retained for 5 years from last contact, unless the individual requests earlier deletion.
              </p>
            </div>

            {/* Register 2 */}
            <div className="pt-8 border-t border-black/8 mb-10">
              <h3 className="text-[15px] font-semibold text-black mb-3">
                Register 2: Contact form register
              </h3>
              <p className="mb-5">
                When a person contacts us through our website contact form or email, we store the information necessary to handle the inquiry.
              </p>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-2">Data processed</h4>
              <ul className="list-disc list-outside ml-5 space-y-1 mb-6 text-black/70">
                <li>Name and email address</li>
                <li>Message content</li>
                <li>Company (if provided)</li>
                <li>Contact history (previous messages on the same matter)</li>
              </ul>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-3">Purpose and legal basis</h4>
              <table className="w-full text-sm border-collapse mb-5">
                <thead>
                  <tr className="border-b border-black/15">
                    <th className="text-left py-2.5 pr-6 font-semibold text-black/55 text-xs tracking-wide">Purpose</th>
                    <th className="text-left py-2.5 font-semibold text-black/55 text-xs tracking-wide">Legal basis (GDPR Art. 6)</th>
                  </tr>
                </thead>
                <tbody className="text-black/70">
                  <tr className="border-b border-black/8">
                    <td className="py-2.5 pr-6 align-top">Handling and responding to inquiries</td>
                    <td className="py-2.5 align-top">Legitimate interest (6(1)(f))</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-6 align-top">Service quality monitoring and improvement</td>
                    <td className="py-2.5 align-top">Legitimate interest (6(1)(f))</td>
                  </tr>
                </tbody>
              </table>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-2">Retention period</h4>
              <p className="text-sm text-black/65">
                Contact form submissions are retained for up to 2 years from the date of inquiry.
              </p>
            </div>

            {/* Register 3 */}
            <div className="pt-8 border-t border-black/8">
              <h3 className="text-[15px] font-semibold text-black mb-3">
                Register 3: Website visitor register
              </h3>
              <p className="mb-5">
                We collect technical data about website usage to ensure the site functions properly and to improve our services.
              </p>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-2">Data processed</h4>
              <ul className="list-disc list-outside ml-5 space-y-1 mb-6 text-black/70">
                <li>IP address and device type</li>
                <li>Browser and operating system</li>
                <li>Pages visited and visit duration</li>
                <li>Traffic source (referrer)</li>
              </ul>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-3">Purpose and legal basis</h4>
              <table className="w-full text-sm border-collapse mb-5">
                <thead>
                  <tr className="border-b border-black/15">
                    <th className="text-left py-2.5 pr-6 font-semibold text-black/55 text-xs tracking-wide">Purpose</th>
                    <th className="text-left py-2.5 font-semibold text-black/55 text-xs tracking-wide">Legal basis (GDPR Art. 6)</th>
                  </tr>
                </thead>
                <tbody className="text-black/70">
                  <tr className="border-b border-black/8">
                    <td className="py-2.5 pr-6 align-top">Website functionality and security</td>
                    <td className="py-2.5 align-top">Legitimate interest (6(1)(f))</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-6 align-top">Visitor analytics and service improvement</td>
                    <td className="py-2.5 align-top">Consent (6(1)(a)) — via cookies</td>
                  </tr>
                </tbody>
              </table>

              <h4 className="text-[12px] font-semibold text-black/50 uppercase tracking-[0.08em] mb-2">Retention period</h4>
              <p className="text-sm text-black/65">
                Technical usage data is retained for a maximum of 12 months.
              </p>
            </div>
          </section>

          <div className="border-t border-black/8" />

          {/* 4 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-4">
              4. Data sources
            </h2>
            <p>
              We primarily receive personal data directly from the data subject: through the contact form, contract process, or direct contact. During prospecting, we may collect publicly available professional contact information from sources such as LinkedIn or company websites.
            </p>
          </section>

          <div className="border-t border-black/8" />

          {/* 5 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-4">
              5. Data recipients and international transfers
            </h2>
            <p className="mb-4">
              We do not sell or disclose personal data to third parties for commercial purposes. Data processing may be outsourced to external service providers (e.g., email and cloud services), who process data on behalf of Smida under a GDPR Article 28 data processing agreement. A current list of sub-processors is available upon request at contact@smida.co.
            </p>
            <p className="mb-4">
              Personal data may be transferred outside the EU/EEA within the limits permitted by law, using European Commission standard contractual clauses or other approved transfer mechanisms. Our server infrastructure is located within the EU/EEA.
            </p>
            <p>
              Data may also be disclosed to authorities when required by law.
            </p>
          </section>

          <div className="border-t border-black/8" />

          {/* 6 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-4">
              6. Data security
            </h2>
            <p className="mb-4">
              Smida uses appropriate physical, technical, and administrative safeguards to protect personal data from unauthorized access, modification, and loss. These include:
            </p>
            <ul className="list-disc list-outside ml-5 space-y-1 text-black/70 mb-4">
              <li>Encryption of network connections (TLS) and traffic filtering</li>
              <li>Controlled access rights management and monitoring</li>
              <li>Strong authentication for servers and systems</li>
              <li>Staff guidance on data protection and confidentiality commitments</li>
              <li>Risk management in service design, implementation, and maintenance</li>
              <li>Data breach notification to the supervisory authority within 72 hours as required by GDPR</li>
            </ul>
          </section>

          <div className="border-t border-black/8" />

          {/* 7 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-4">
              7. Your rights
            </h2>
            <p className="mb-5">You have the following rights under GDPR regarding your personal data:</p>

            <div className="space-y-0">
              {[
                ["Right of access (Art. 15)", "The right to obtain confirmation of whether we process your data, and to access that data."],
                ["Right to rectification (Art. 16)", "The right to request correction of inaccurate or incomplete data."],
                ["Right to erasure (Art. 17)", "The right to request deletion of your data in certain circumstances (\u201cright to be forgotten\u201d)."],
                ["Right to restrict processing (Art. 18)", "The right to request restriction of processing, for example during a dispute."],
                ["Right to object (Art. 21)", "The right to object to processing based on legitimate interest, including direct marketing."],
                ["Right to data portability (Art. 20)", "The right to receive your data in a machine-readable format when processing is based on contract."],
              ].map(([title, desc]) => (
                <div key={title} className="py-3.5 border-b border-black/8 flex flex-col sm:flex-row gap-2 sm:gap-6">
                  <span className="text-sm font-semibold text-black shrink-0 sm:w-52">{title}</span>
                  <span className="text-sm text-black/60">{desc}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 text-sm text-black/60">
              <p>
                <span className="font-medium text-black/75">Withdrawing consent:</span> Where processing is based on consent (e.g., analytics cookies), you may withdraw your consent at any time without consequence. This does not affect the lawfulness of processing prior to withdrawal.
              </p>
              <p>
                <span className="font-medium text-black/75">Submitting requests:</span> Rights requests can be sent to contact@smida.co. We will respond within the 30-day period required by GDPR.
              </p>
              <p>
                <span className="font-medium text-black/75">Right to complain:</span> If you believe your personal data has been processed unlawfully, you have the right to file a complaint with the Data Protection Ombudsman:{" "}
                <a href="https://www.tietosuoja.fi" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 decoration-black/25 hover:decoration-black/60 transition-colors">
                  www.tietosuoja.fi
                </a>
              </p>
            </div>
          </section>

          <div className="border-t border-black/8" />

          {/* 8 */}
          <section>
            <h2 className="text-[13px] font-semibold text-black uppercase tracking-[0.1em] mb-4">
              8. Changes to this privacy policy
            </h2>
            <p>
              We reserve the right to update this privacy policy as our business or applicable legislation changes. We will notify our clients of significant changes via email or on our website before they take effect. The effective date is always shown at the top of this page.
            </p>
          </section>

        </div>

        {/* Document footer */}
        <footer className="mt-14 pt-8 border-t border-black/10 text-xs text-black/35 tracking-wide">
          Smida Oy&nbsp;&nbsp;&middot;&nbsp;&nbsp;contact@smida.co&nbsp;&nbsp;&middot;&nbsp;&nbsp;smida.co
          <br />
          <span className="mt-1 inline-block">Created: 27 April 2026&nbsp;&nbsp;&middot;&nbsp;&nbsp;Version 1.0</span>
        </footer>

      </div>
    </div>
  );
}
