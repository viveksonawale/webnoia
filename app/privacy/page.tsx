import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Privacy Policy | Webnoia",
  description:
    "Learn how Webnoia handles your personal information, data collection, and privacy practices.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col items-center w-full">
        <section className="w-full py-20 md:py-32 bg-brand-white">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            {/* Header */}
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-jade" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                  Legal
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-3">
                Privacy Policy
              </h1>
              <p className="text-gray-500 text-sm">
                Last updated: 11 December 2026
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-gray max-w-none [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:tracking-tight [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-gray-600 [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:space-y-2 [&_li]:text-gray-600 [&_li]:leading-relaxed [&_strong]:text-brand-dark [&_a]:text-brand-jade [&_a]:underline [&_a:hover]:text-jade-mid">
              <p>
                Webnoia (&quot;Webnoia&quot;, &quot;we&quot;, &quot;us&quot;,
                or &quot;our&quot;) is a sole proprietorship owned and operated
                by <strong>Vivek Ramesh Sonawale</strong> in India.
              </p>
              <p>
                This Privacy Policy explains how Webnoia handles personal
                information collected through <strong>webnoia.com</strong>,
                including information submitted through our
                contact/consultation form and information used to schedule
                meetings.
              </p>

              <h2>1. Who We Are</h2>
              <p>
                <strong>Business:</strong> Webnoia
                <br />
                <strong>Legal owner:</strong> Vivek Ramesh Sonawale
                <br />
                <strong>Business type:</strong> Sole Proprietorship
                <br />
                <strong>Udyam Registration:</strong> UDYAM-MH-27-0276185
                <br />
                <strong>Registered business address:</strong> 201, Shri Sai
                Apartment, Ganga Nagar, Neral, Maharashtra, India
                <br />
                <strong>Email:</strong>{" "}
                <a href="mailto:webnoiaofficial@gmail.com">
                  webnoiaofficial@gmail.com
                </a>
                <br />
                <strong>Phone:</strong> +91 9975558544
                <br />
                <strong>Website:</strong> webnoia.com
              </p>
              <p>Webnoia is currently not GST registered.</p>

              <h2>2. Information We Collect</h2>
              <p>
                We may collect information that you voluntarily provide when
                contacting Webnoia or requesting a consultation, including:
              </p>
              <ul className="list-disc pl-6">
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Company or business name</li>
                <li>
                  Project requirements and other information you choose to
                  provide
                </li>
                <li>Information included in communications with Webnoia</li>
              </ul>
              <p>
                If you schedule a meeting through our website, the scheduling
                service may collect information required to create and manage the
                booking, such as your name, email address, phone number, booking
                details, and responses to scheduling questions.
              </p>

              <h2>3. Scheduling Services</h2>
              <p>
                Webnoia uses <strong>Cal.com</strong> to allow visitors and
                prospective clients to schedule consultations.
              </p>
              <p>
                When you use the scheduling functionality, information you
                submit may be processed by Cal.com in accordance with its own
                privacy practices and terms.
              </p>
              <p>
                We recommend reviewing the applicable Cal.com privacy
                information before submitting personal information through the
                scheduling service.
              </p>

              <h2>4. Email and Communication Services</h2>
              <p>
                Webnoia uses <strong>Resend</strong> as an email delivery
                service for business communications, including contact-form and
                consultation-related emails.
              </p>
              <p>
                Information submitted through a Webnoia form may be transmitted
                to the services necessary to process and deliver the
                communication.
              </p>
              <p>We do not sell personal information.</p>

              <h2>5. How We Use Personal Information</h2>
              <p>We may use information to:</p>
              <ul className="list-disc pl-6">
                <li>Respond to inquiries</li>
                <li>Discuss potential projects</li>
                <li>Schedule and manage consultations</li>
                <li>Prepare proposals, quotations, and project plans</li>
                <li>Communicate about active or completed projects</li>
                <li>Provide support and maintenance</li>
                <li>Maintain business and transaction records</li>
                <li>
                  Protect the security and integrity of our website and services
                </li>
                <li>Comply with legal obligations</li>
                <li>Improve our website and services where appropriate</li>
              </ul>
              <p>
                We do not use personal information for unrelated purposes without
                an appropriate legal basis or notice.
              </p>

              <h2>6. Cookies and Analytics</h2>
              <p>
                At the time of this Policy&apos;s publication, Webnoia does not
                intentionally use:
              </p>
              <ul className="list-disc pl-6">
                <li>Google Analytics</li>
                <li>Google Tag Manager</li>
                <li>Vercel Analytics</li>
                <li>Meta Pixel</li>
                <li>Microsoft Clarity</li>
                <li>Hotjar</li>
                <li>Advertising/tracking pixels</li>
              </ul>
              <p>
                Webnoia also does not intentionally use analytics or
                advertising tracking cookies on the website at this time.
              </p>
              <p>
                The website may still use cookies or similar technologies that
                are technically necessary for website functionality or
                third-party services embedded in the website.
              </p>
              <p>
                If Webnoia introduces analytics, advertising, tracking, or other
                non-essential technologies in the future, this Policy may be
                updated accordingly.
              </p>

              <h2>7. Third-Party Services</h2>
              <p>
                Webnoia may use third-party service providers to operate its
                website and business.
              </p>
              <p>Depending on the service used, these may include:</p>
              <ul className="list-disc pl-6">
                <li>Cal.com — consultation scheduling</li>
                <li>Resend — email delivery</li>
                <li>Hosting and infrastructure providers</li>
                <li>Domain and DNS providers</li>
                <li>
                  Other service providers required to provide Webnoia services
                </li>
              </ul>
              <p>
                Third-party providers may process information according to their
                own terms and privacy policies.
              </p>

              <h2>8. Sharing of Information</h2>
              <p>Webnoia does not sell personal information.</p>
              <p>
                We may share or provide access to information where reasonably
                necessary with:
              </p>
              <ul className="list-disc pl-6">
                <li>
                  Service providers that help operate our website or business
                </li>
                <li>Email and scheduling providers</li>
                <li>
                  Hosting, infrastructure, security, or technical providers
                </li>
                <li>Professional advisers where necessary</li>
                <li>
                  Government authorities or law-enforcement bodies where required
                  by applicable law
                </li>
              </ul>
              <p>
                We do not intentionally share personal information with third
                parties for unrelated marketing purposes.
              </p>

              <h2>9. Data Retention</h2>
              <p>
                Webnoia retains personal information only for as long as
                reasonably necessary for the purposes for which it was
                collected, including responding to inquiries, providing
                services, maintaining project and business records, resolving
                disputes, and meeting legal, accounting, or other legitimate
                obligations.
              </p>
              <p>
                Different categories of information may therefore be retained
                for different periods.
              </p>
              <p>
                When information is no longer reasonably required and there is
                no legal or legitimate reason to retain it, Webnoia may delete
                or anonymize it.
              </p>
              <p>
                Third-party providers may retain information according to their
                own retention policies.
              </p>

              <h2>10. Security</h2>
              <p>
                Webnoia takes reasonable technical and organizational measures
                to protect personal information against unauthorized access,
                misuse, alteration, disclosure, or destruction.
              </p>
              <p>
                However, no internet transmission or electronic storage system
                can be guaranteed to be completely secure.
              </p>

              <h2>11. Your Requests and Rights</h2>
              <p>
                Subject to applicable law, you may contact Webnoia to request:
              </p>
              <ul className="list-disc pl-6">
                <li>Information about personal data held by us</li>
                <li>Correction of inaccurate information</li>
                <li>Deletion of personal information where legally permissible</li>
                <li>Other requests available under applicable data-protection law</li>
              </ul>
              <p>Requests should be sent to:</p>
              <p>
                <strong>
                  <a href="mailto:webnoiaofficial@gmail.com">
                    webnoiaofficial@gmail.com
                  </a>
                </strong>
              </p>
              <p>
                We may need to verify the identity of the requester before
                processing certain requests.
              </p>

              <h2>12. Children&apos;s Privacy</h2>
              <p>
                Webnoia&apos;s website and services are intended for businesses,
                professionals, and general users and are not knowingly directed
                toward children.
              </p>
              <p>
                If we become aware that personal information has been submitted
                by a child in circumstances where collection is not permitted, we
                will take reasonable steps to address it.
              </p>

              <h2>13. Grievance / Privacy Contact</h2>
              <p>For privacy questions, concerns, or requests, contact:</p>
              <p>
                <strong>Vivek Ramesh Sonawale</strong>
                <br />
                Proprietor, Webnoia
                <br />
                201, Shri Sai Apartment, Ganga Nagar, Neral, Maharashtra, India
                <br />
                Email:{" "}
                <a href="mailto:webnoiaofficial@gmail.com">
                  webnoiaofficial@gmail.com
                </a>
                <br />
                Phone: +91 9975558544
              </p>

              <h2>14. Changes to This Policy</h2>
              <p>
                Webnoia may update this Privacy Policy when its services,
                technologies, legal requirements, or data practices change.
              </p>
              <p>
                The &quot;Last updated&quot; date will be changed when material
                updates are made.
              </p>

              <h2>15. Governing Law</h2>
              <p>
                This Privacy Policy is governed by the applicable laws of India.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
