import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Terms of Use",
  description: "Website Terms of Use for Webnoia (webnoia.com).",
};

export default function TermsOfUsePage() {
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
                Terms of Use
              </h1>
              <p className="text-gray-500 text-sm">
                Last updated: 11 December 2026
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-gray max-w-none [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:tracking-tight [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-gray-600 [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:space-y-2 [&_li]:text-gray-600 [&_li]:leading-relaxed [&_strong]:text-brand-dark [&_a]:text-brand-jade [&_a]:underline [&_a:hover]:text-jade-mid [&_table]:w-full [&_table]:my-6 [&_th]:text-left [&_th]:text-brand-dark [&_th]:font-semibold [&_th]:py-2 [&_th]:pr-4 [&_th]:border-b [&_th]:border-brand-border [&_td]:py-2 [&_td]:pr-4 [&_td]:text-gray-600 [&_td]:border-b [&_td]:border-brand-border/50">
              <p>
                These Terms of Use apply to your access to and use of{" "}
                <strong>webnoia.com</strong> (the &quot;Website&quot;). They
                cover general Website use only. Any project or development
                services provided by Webnoia are governed by the applicable
                approved proposal, quotation, and Client Service Agreement.
              </p>

              <h2>1. Business Information</h2>
              <p>
                <strong>Business:</strong> Webnoia
                <br />
                <strong>Owner:</strong> Vivek Ramesh Sonawale
                <br />
                <strong>Business type:</strong> Sole Proprietorship
                <br />
                <strong>Udyam Registration:</strong> UDYAM-MH-27-0276185
                <br />
                <strong>Registered address:</strong> 201, Shri Sai Apartment,
                Ganga Nagar, Neral, Maharashtra, India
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

              <h2>2. Acceptable Website Use</h2>
              <p>
                You may use the Website for lawful purposes and in a manner that
                does not interfere with its operation, security, or
                availability.
              </p>
              <p>You must not:</p>
              <ul className="list-disc pl-6">
                <li>
                  Use the Website for unlawful, fraudulent, or harmful purposes.
                </li>
                <li>
                  Attempt unauthorized access to the Website, its accounts,
                  servers, or systems.
                </li>
                <li>
                  Interfere with or disrupt Website operation, security, or
                  infrastructure.
                </li>
                <li>
                  Upload or transmit malware, malicious code, or harmful
                  material.
                </li>
                <li>
                  Scrape, copy, reproduce, redistribute, or commercially exploit
                  Website content without permission, except where permitted by
                  law.
                </li>
              </ul>
              <p>
                Webnoia may restrict access or take reasonable steps to protect
                the Website where misuse or a security risk is identified.
              </p>

              <h2>3. Website Content and Intellectual Property</h2>
              <p>
                Unless stated otherwise, the Website and its original
                content—including Webnoia&apos;s name, branding, logo, text,
                graphics, layout, and design—are owned by Webnoia or used under
                applicable licences.
              </p>
              <p>
                You may view and use Website content for personal or internal
                informational purposes. You must not reproduce, modify, publish,
                distribute, or commercially exploit Website content without
                Webnoia&apos;s prior written permission, except where permitted
                by applicable law.
              </p>
              <p>
                Ownership of work created for a Webnoia client is governed
                separately by the applicable Client Service Agreement. These
                Website Terms do not replace or amend that agreement.
              </p>

              <h2>4. Website Information and Availability</h2>
              <p>
                Website content is provided for general information about
                Webnoia and its services. It is not a project quotation, binding
                offer, or guarantee that a particular service, feature, price,
                timeline, or availability will be provided.
              </p>
              <p>
                Information on the Website may be updated or changed. Webnoia
                does not guarantee that the Website will always be available,
                uninterrupted, secure, or free from errors.
              </p>

              <h2>5. Third-Party Websites and Services</h2>
              <p>
                The Website may link to or include services provided by third
                parties. Those services are governed by their own terms, privacy
                policies, availability, and practices.
              </p>
              <p>
                Webnoia does not control third-party websites or services and is
                not responsible for their content, availability, or practices.
                The inclusion of a link does not imply endorsement.
              </p>

              <h2>6. Privacy and Client Projects</h2>
              <p>
                Use of the Website is also subject to the{" "}
                <Link href="/privacy">Webnoia Privacy Policy</Link>, which
                explains how personal information submitted through the Website
                and related communication or scheduling tools is handled.
              </p>
              <p>
                If you engage Webnoia for a project, the project&apos;s scope,
                fees, payment milestones, content requirements, revisions,
                support, intellectual property, cancellation, and other service
                terms will be set out in the applicable Client Service Agreement
                and referenced policies.
              </p>
              <p>
                If these Website Terms conflict with a signed Client Service
                Agreement on a project-specific matter, the Client Service
                Agreement will prevail for that project.
              </p>

              <h2>7. Changes to These Terms</h2>
              <p>
                Webnoia may update these Terms when Website functionality,
                business practices, or legal requirements change. The &quot;Last
                updated&quot; date will indicate when material changes were made.
              </p>
              <p>
                Updated Terms will apply to Website use from the date they are
                published, to the extent permitted by applicable law.
              </p>

              <h2>8. Governing Law</h2>
              <p>
                These Terms are governed by the applicable laws of India.
                Subject to applicable law, disputes concerning these Website
                Terms will be subject to the jurisdiction of the competent
                courts in <strong>Neral, Maharashtra, India</strong>.
              </p>

              <h2>9. Contact</h2>
              <p>For general enquiries and support:</p>
              <p>
                <strong>
                  <a href="mailto:webnoiaofficial@gmail.com">
                    webnoiaofficial@gmail.com
                  </a>
                </strong>
              </p>
              <p>
                <strong>Webnoia</strong>
                <br />
                Owned and operated by <strong>Vivek Ramesh Sonawale</strong>
                <br />
                201, Shri Sai Apartment, Ganga Nagar, Neral, Maharashtra, India
                <br />
                +91 9975558544
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
