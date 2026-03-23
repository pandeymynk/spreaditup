import React from 'react';
import PageLayout from '../components/ui/PageLayout';
import { CONTACT_INFO } from '../data';

const LAST_UPDATED = 'March 2026';

const TOC = [
  { id: 'acceptance',         label: '1. Acceptance of Terms'             },
  { id: 'services',           label: '2. Services & Scope of Work'        },
  { id: 'payment',            label: '3. Payment Terms'                   },
  { id: 'ad-spend',           label: '4. Ad Spend & Third-Party Budgets'  },
  { id: 'client-obligations', label: '5. Client Obligations'              },
  { id: 'ip',                 label: '6. Intellectual Property'           },
  { id: 'confidentiality',    label: '7. Confidentiality'                 },
  { id: 'results',            label: '8. Results & Guarantees'            },
  { id: 'termination',        label: '9. Termination'                     },
  { id: 'liability',          label: '10. Limitation of Liability'        },
  { id: 'governing-law',      label: '11. Governing Law & Jurisdiction'   },
  { id: 'contact-terms',      label: '12. Contact Us'                     },
];

export default function TermsOfService() {
  return (
    <PageLayout
      tag="Legal"
      tagColor="var(--color-gold)"
      title="Terms of Service"
      subtitle={`Last updated: ${LAST_UPDATED} · Governed by the laws of India`}
    >

      {/* ── Intro ─────────────────────────────────────────────────── */}
      <div className="prose">
        <div className="highlight-box">
          <p>
            These Terms of Service ("Terms") govern the relationship between <strong>Spreaditup</strong> ("Agency", "we", "us"), a digital marketing agency based in <strong>Jammu, Jammu &amp; Kashmir, India</strong>, and the individual or business ("Client", "you") engaging our services. By signing a service agreement, making payment, or using our services, you agree to these Terms in full.
          </p>
        </div>
      </div>

      {/* ── TOC ───────────────────────────────────────────────────── */}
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

        <h2 id="acceptance">1. Acceptance of Terms</h2>
        <p>
          By engaging Spreaditup for any service — whether through a written agreement, email confirmation, WhatsApp message, or payment — you acknowledge that you have read, understood, and agree to be bound by these Terms. If you are entering into this agreement on behalf of a company or organisation, you represent that you have the authority to bind that entity.
        </p>

        <h2 id="services">2. Services &amp; Scope of Work</h2>
        <p>
          The specific services to be delivered are outlined in your signed Service Agreement or Proposal document. These may include, but are not limited to:
        </p>
        <ul>
          <li>Social media content creation and management</li>
          <li>Video editing and content repurposing</li>
          <li>Performance marketing (Meta Ads, Google Ads)</li>
          <li>Graphic design and brand collateral</li>
          <li>Local SEO and Google Business Profile management</li>
          <li>Email marketing and WhatsApp campaign support</li>
        </ul>
        <p>
          Any additional services not specified in the original agreement will require a written amendment and may be subject to additional fees.
        </p>
        <p>
          We reserve the right to subcontract any part of the work to qualified professionals. However, we remain responsible for the quality and delivery of all contracted work.
        </p>

        <h2 id="payment">3. Payment Terms</h2>
        <ul>
          <li><strong>Advance payment:</strong> 100% of the monthly retainer fee is due at the start of each billing cycle, before work commences for that month.</li>
          <li><strong>Currency:</strong> All fees are quoted and billed in Indian Rupees (INR) unless otherwise stated in the agreement.</li>
          <li><strong>Overdue payments:</strong> Invoices not paid within 7 days of the due date may result in a pause of services. Work will resume upon receipt of full payment.</li>
          <li><strong>GST:</strong> Applicable Goods and Services Tax (GST) will be added to all invoices as required under Indian tax law.</li>
          <li><strong>No refunds:</strong> Due to the time-based nature of our services, retainer fees already paid are non-refundable once work has commenced for that billing period.</li>
        </ul>

        <h2 id="ad-spend">4. Ad Spend &amp; Third-Party Budgets</h2>
        <p>
          Monthly advertising budgets paid to Meta, Google, or any other platform are entirely <strong>separate from our agency retainer</strong>. These amounts are:
        </p>
        <ul>
          <li>Billed directly by the respective platform to the client's registered payment method</li>
          <li>Not included in Spreaditup's retainer unless explicitly stated otherwise in writing</li>
          <li>Recommended at a minimum of ₹15,000–₹30,000 per month for meaningful results</li>
          <li>Managed and optimised by Spreaditup on the client's behalf, but owned entirely by the client's ad accounts</li>
        </ul>

        <h2 id="client-obligations">5. Client Obligations</h2>
        <p>To enable us to deliver effective work, the client agrees to:</p>
        <ul>
          <li>Provide timely access to social media accounts, ad accounts, and brand assets within 5 business days of agreement start</li>
          <li>Review and approve content within the agreed turnaround time (typically 24–48 hours); delays may affect the content calendar</li>
          <li>Provide accurate business information, including any legally required disclosures relevant to their industry</li>
          <li>Ensure that all products, services, and claims in content are truthful, legal, and compliant with applicable Indian laws and platform policies</li>
          <li>Not engage competing agencies for the same scope of work during the contract period without prior written notice</li>
        </ul>

        <h2 id="ip">6. Intellectual Property</h2>
        <h3>Client's IP:</h3>
        <p>
          The client retains ownership of all brand assets, logos, videos, and original content provided to Spreaditup. We use these assets solely to deliver the contracted services.
        </p>
        <h3>Work product:</h3>
        <p>
          Upon full payment of all outstanding fees, all final deliverables — including edited videos, graphics, ad creatives, and copy — become the property of the client. Intermediate files, templates, and internal processes remain the property of Spreaditup.
        </p>
        <h3>Portfolio use:</h3>
        <p>
          We reserve the right to use final published work (social media posts, reels, ads) in our portfolio and for marketing purposes, unless the client specifically requests otherwise in writing.
        </p>

        <h2 id="confidentiality">7. Confidentiality</h2>
        <p>
          Both parties agree to keep confidential any proprietary business information, pricing, strategies, and client data shared during the engagement. This obligation survives termination of the agreement for a period of <strong>2 years</strong>.
        </p>
        <p>
          Spreaditup will not disclose client-specific campaign data, revenue figures, or business strategies to third parties without prior written consent, except as required by law.
        </p>

        <h2 id="results">8. Results &amp; Guarantees</h2>
        <p>
          While we are committed to delivering measurable growth and have a strong track record of results, we cannot guarantee specific outcomes such as follower counts, lead volumes, or revenue figures. Digital marketing results depend on factors including but not limited to:
        </p>
        <ul>
          <li>Market conditions and competitive landscape in the client's industry</li>
          <li>Platform algorithm changes by Meta, Google, and others</li>
          <li>Client's product/service quality and conversion funnel outside of our scope</li>
          <li>Timely approval of content and adequate ad spend allocation</li>
        </ul>
        <p>
          We offer a <strong>Zero-Risk Pilot</strong> for new clients — if we do not demonstrate measurable engagement growth in Month 1, the client may exit the agreement without further obligation.
        </p>

        <h2 id="termination">9. Termination</h2>
        <ul>
          <li><strong>By the client:</strong> The client may terminate the agreement with 30 days' written notice after the minimum contract period (typically 3 months). Fees for the notice period remain payable.</li>
          <li><strong>By Spreaditup:</strong> We reserve the right to terminate the agreement immediately if the client breaches these Terms, engages in illegal activity, or fails to make payment within 14 days of a missed due date.</li>
          <li><strong>On termination:</strong> All final paid deliverables will be transferred to the client. Access to ad accounts and social profiles managed by us will be returned promptly.</li>
        </ul>

        <h2 id="liability">10. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted under applicable Indian law, Spreaditup's total liability to the client for any claim arising out of or related to these Terms shall not exceed the total fees paid by the client in the 3 months preceding the claim.
        </p>
        <p>
          We shall not be liable for any indirect, incidental, special, or consequential damages, including but not limited to loss of profit, revenue, data, or business opportunity, even if we have been advised of the possibility of such damages.
        </p>
        <p>
          We are not liable for any actions, suspensions, or penalties imposed by third-party platforms (Meta, Google, etc.) on the client's accounts, provided we have acted in good faith within the platform's published guidelines.
        </p>

        <h2 id="governing-law">11. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms are governed by and construed in accordance with the laws of <strong>India</strong>. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in <strong>Jammu, Jammu &amp; Kashmir, India</strong>.
        </p>
        <p>
          Before initiating any legal proceedings, both parties agree to first attempt to resolve disputes through good-faith negotiation for a period of 30 days.
        </p>

        <h2 id="contact-terms">12. Contact Us</h2>
        <p>
          For any questions about these Terms or to discuss any concerns, please contact us:
        </p>
        <p>
          <strong>Spreaditup</strong><br />
          Jammu, Jammu &amp; Kashmir, India
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
          <a href={`mailto:${CONTACT_INFO.email}`} className="contact-link">✉️ Email Us</a>
          <a href={CONTACT_INFO.phoneHref} className="contact-link">📞 Call Us</a>
        </div>
      </div>

    </PageLayout>
  );
}
