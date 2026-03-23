import React from 'react';
import PageLayout from '../components/ui/PageLayout';
import { CONTACT_INFO } from '../data';

const LAST_UPDATED = 'March 2026';

const TOC = [
  { id: 'information-we-collect',    label: '1. Information We Collect'      },
  { id: 'how-we-use',                label: '2. How We Use Your Information' },
  { id: 'sharing',                   label: '3. Sharing of Information'       },
  { id: 'data-storage',              label: '4. Data Storage & Security'      },
  { id: 'cookies',                   label: '5. Cookies'                     },
  { id: 'third-party',               label: '6. Third-Party Services'        },
  { id: 'your-rights',               label: '7. Your Rights'                 },
  { id: 'children',                  label: '8. Children\'s Privacy'         },
  { id: 'changes',                   label: '9. Changes to This Policy'      },
  { id: 'contact-privacy',           label: '10. Contact Us'                 },
];

export default function PrivacyPolicy() {
  return (
    <PageLayout
      tag="Legal"
      tagColor="var(--color-purple-light)"
      title="Privacy Policy"
      subtitle={`Last updated: ${LAST_UPDATED} · Applicable jurisdiction: India`}
    >

      {/* ── Intro ─────────────────────────────────────────────────── */}
      <div className="prose">
        <div className="highlight-box">
          <p>
            This Privacy Policy describes how <strong>Spreaditup</strong> ("we", "us", or "our"), a digital marketing agency based in <strong>Jammu, India</strong>, collects, uses, and protects information obtained from clients and visitors to our website. By engaging our services or using our website, you agree to the terms described below.
          </p>
        </div>
      </div>

      {/* ── Table of Contents ─────────────────────────────────────── */}
      <div className="legal-toc">
        <div className="legal-toc-title">Table of Contents</div>
        <div className="legal-toc-list">
          {TOC.map((item) => (
            <a key={item.id} href={`#${item.id}`}>{item.label}</a>
          ))}
        </div>
      </div>

      {/* ── Sections ──────────────────────────────────────────────── */}
      <div className="prose">

        <h2 id="information-we-collect">1. Information We Collect</h2>
        <p>We collect information in the following ways:</p>
        <h3>Information you provide directly:</h3>
        <ul>
          <li>Name, email address, phone number, and company name when you fill in our contact form or book a strategy call</li>
          <li>Business information, marketing goals, and brand assets shared during onboarding</li>
          <li>Communication records — emails, WhatsApp messages, and call notes related to your project</li>
          <li>Payment information processed through secure third-party payment gateways (we do not store card numbers)</li>
        </ul>
        <h3>Information collected automatically:</h3>
        <ul>
          <li>IP address, browser type, device type, and pages visited on our website</li>
          <li>Analytics data via Google Analytics (anonymised where applicable)</li>
          <li>Cookie data as described in Section 5</li>
        </ul>

        <h2 id="how-we-use">2. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Deliver, manage, and improve the marketing services you have engaged us for</li>
          <li>Communicate with you about campaigns, reports, strategy calls, and invoices</li>
          <li>Send you relevant updates, case studies, or service information (you may opt out at any time)</li>
          <li>Improve our website and service offerings through aggregated analytics</li>
          <li>Comply with applicable Indian laws and regulations, including the Information Technology Act, 2000 and its amendments</li>
        </ul>
        <p>
          We do <strong>not</strong> sell, rent, or trade your personal information to third parties for their marketing purposes.
        </p>

        <h2 id="sharing">3. Sharing of Information</h2>
        <p>We may share your information only in the following limited circumstances:</p>
        <ul>
          <li><strong>Service partners:</strong> Platforms such as Meta, Google, and other advertising or analytics tools necessary to deliver your campaigns. These platforms have their own privacy policies.</li>
          <li><strong>Legal requirements:</strong> When required by Indian law, court order, or regulatory authorities.</li>
          <li><strong>Business transfer:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred with appropriate notice to you.</li>
        </ul>

        <h2 id="data-storage">4. Data Storage &amp; Security</h2>
        <p>
          Your data is stored on secure servers and within tools such as Google Workspace, project management platforms, and analytics dashboards. We use industry-standard encryption, access controls, and regular security reviews to protect your information.
        </p>
        <p>
          We retain client data for a period of <strong>3 years</strong> after the end of a service engagement, after which it is securely deleted unless required by law to retain longer.
        </p>
        <p>
          While we take reasonable precautions, no method of data transmission over the internet is 100% secure. We cannot guarantee absolute security but are committed to protecting your data to the best of our ability.
        </p>

        <h2 id="cookies">5. Cookies</h2>
        <p>
          Our website uses cookies — small text files stored on your device — to improve your browsing experience and understand how visitors interact with our site.
        </p>
        <ul>
          <li><strong>Essential cookies:</strong> Required for the website to function correctly</li>
          <li><strong>Analytics cookies:</strong> Help us understand traffic patterns (via Google Analytics)</li>
          <li><strong>Marketing cookies:</strong> Used by Meta Pixel and Google Tag Manager to measure ad campaign performance</li>
        </ul>
        <p>
          You may disable cookies through your browser settings. Note that disabling certain cookies may affect the functionality of the website.
        </p>

        <h2 id="third-party">6. Third-Party Services</h2>
        <p>
          In delivering our services, we may use the following third-party platforms, each governed by their own privacy policies:
        </p>
        <ul>
          <li>Meta (Facebook &amp; Instagram) — advertising and social media management</li>
          <li>Google (Google Ads, Analytics, Workspace, YouTube) — advertising, analytics, and communications</li>
          <li>WhatsApp Business — client communications</li>
          <li>Razorpay or similar — payment processing (India)</li>
          <li>Canva, Adobe Creative Cloud — design tools</li>
        </ul>
        <p>
          We encourage you to review the privacy policies of these services independently.
        </p>

        <h2 id="your-rights">7. Your Rights</h2>
        <p>Under applicable Indian law, you have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate or incomplete data</li>
          <li>Request deletion of your data (subject to legal retention requirements)</li>
          <li>Withdraw consent for marketing communications at any time</li>
          <li>Lodge a complaint with the relevant data protection authority</li>
        </ul>
        <p>To exercise any of these rights, please contact us using the details in Section 10.</p>

        <h2 id="children">8. Children's Privacy</h2>
        <p>
          Our services are not directed at individuals under the age of 18. We do not knowingly collect personal information from minors. If we become aware that a minor has submitted personal information, we will delete it promptly.
        </p>

        <h2 id="changes">9. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The updated version will be posted on this page with a revised "Last Updated" date. We encourage you to review this page periodically. Continued use of our services after changes are posted constitutes your acceptance of the updated policy.
        </p>

        <h2 id="contact-privacy">10. Contact Us</h2>
        <p>
          For any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal data, please reach out:
        </p>
        <p><strong>Spreaditup</strong><br />Jammu, Jammu &amp; Kashmir, India</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
          <a href={`mailto:${CONTACT_INFO.email}`} className="contact-link">✉️ Email Us</a>
          <a href={CONTACT_INFO.phoneHref} className="contact-link">📞 Call Us</a>
        </div>
      </div>

    </PageLayout>
  );
}
