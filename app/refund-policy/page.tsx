import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Refund & Cancellation Policy | Webnoia",
  description:
    "Webnoia's refund and cancellation policy for project services.",
};

export default function RefundPolicyPage() {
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
                Refund &amp; Cancellation Policy
              </h1>
              <p className="text-gray-500 text-sm">
                Last updated: 11 December 2026
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-gray max-w-none [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:tracking-tight [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-gray-600 [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:space-y-2 [&_ol]:mb-4 [&_ol]:space-y-2 [&_li]:text-gray-600 [&_li]:leading-relaxed [&_strong]:text-brand-dark [&_a]:text-brand-jade [&_a]:underline [&_a:hover]:text-jade-mid [&_table]:w-full [&_th]:text-left [&_th]:text-brand-dark [&_th]:font-semibold [&_th]:py-2 [&_th]:pr-4 [&_th]:border-b [&_th]:border-brand-border [&_td]:py-2 [&_td]:pr-4 [&_td]:text-gray-600 [&_td]:border-b [&_td]:border-brand-border/50">
              <p>
                This Refund &amp; Cancellation Policy explains how Webnoia
                handles project cancellations and refunds. It applies alongside
                the applicable Client Service Agreement.
              </p>

              <h2>1. Scope</h2>
              <p>
                This Policy applies to Webnoia projects and services unless a
                signed Client Service Agreement or written project-specific
                agreement expressly provides different terms.
              </p>

              <h2>2. Standard Project Payment Structure</h2>
              <p>
                Unless otherwise agreed in writing, the standard project payment
                schedule is:
              </p>
              <ul className="list-disc pl-6">
                <li>
                  <strong>50% — Project commencement:</strong> Payable before
                  work begins.
                </li>
                <li>
                  <strong>30% — Design approval:</strong> Payable after the
                  Client approves the agreed design/prototype milestone.
                </li>
                <li>
                  <strong>20% — Before complete handover:</strong> Payable after
                  completion of the agreed project work and before complete
                  final handover or transfer of the agreed final deliverables.
                </li>
              </ul>
              <p>
                Webnoia will begin project work only after both of the following
                have been satisfied:
              </p>
              <ol className="list-decimal pl-6">
                <li>
                  Webnoia has received and confirmed the initial{" "}
                  <strong>50% project payment</strong>.
                </li>
                <li>
                  The Client has supplied the required content and materials
                  that the Client has or intends to include in the agreed
                  project, in accordance with the Client Service Agreement.
                </li>
              </ol>
              <p>
                If the Client intends to include content that it expects to
                obtain later, the Client must obtain and provide that content
                before project work begins. This requirement applies only to
                content the Client intends to provide; content creation or
                sourcing by Webnoia must be expressly included in the approved
                project scope.
              </p>
              <p>
                Invoices are generally due within{" "}
                <strong>7 calendar days</strong>, unless the applicable invoice
                states a different due date. The 50% commencement payment must
                nevertheless be received before work starts. The general invoice
                period does not permit Webnoia to begin work before the
                commencement conditions are met.
              </p>

              <h2>3. Cancellation Before Work Begins</h2>
              <p>
                Webnoia will not begin project work until it has received the
                initial <strong>50% payment</strong> and the Client has provided
                the required content and materials that the Client has or
                intends to include in the project.
              </p>
              <p>
                If the Client cancels before Webnoia has started work, including
                where the commencement conditions have not yet been satisfied,
                the upfront amount may be refunded.
              </p>
              <p>
                Any unavoidable payment-processing charges or third-party costs
                already incurred for the project may be deducted where
                applicable.
              </p>

              <h2>4. Cancellation After Work Has Begun</h2>
              <p>If the Client cancels after work has started:</p>
              <ol className="list-decimal pl-6">
                <li>
                  Webnoia will determine the value of work completed against the
                  agreed project scope and milestones.
                </li>
                <li>
                  Amounts already paid will be applied toward completed work.
                </li>
                <li>
                  If the Client has paid more than the value of completed work,
                  the eligible balance will be refunded.
                </li>
                <li>
                  If the value of completed work exceeds the amount already
                  paid, the remaining amount becomes payable.
                </li>
                <li>
                  Third-party costs already incurred may be non-refundable.
                </li>
              </ol>
              <p>
                This approach is intended to ensure that cancellation does not
                unfairly charge the Client for work that has not been completed,
                while also ensuring that Webnoia is paid for work already
                performed.
              </p>

              <h2>5. Cancellation by Webnoia</h2>
              <p>
                If Webnoia is unable to complete a project for reasons within
                Webnoia&apos;s reasonable control, Webnoia will refund eligible
                amounts relating to agreed work or milestones that have not been
                delivered.
              </p>
              <p>
                No refund will be due for completed work or third-party costs
                already incurred, except where required by applicable law or
                otherwise agreed.
              </p>

              <h2>6. Client-Caused Delays</h2>
              <p>
                The Client must provide the content and materials it has or
                intends to include in the project before work begins, as
                described in the Client Service Agreement. If the initial 50%
                payment or required Client content has not been received, the
                project will not commence.
              </p>
              <p>
                After work has begun, a project may be delayed when the Client
                does not provide remaining information, feedback, approvals,
                credentials, payments, or other agreed dependencies.
              </p>
              <p>
                Client-caused delays do not automatically create a right to a
                refund. If prolonged Client inactivity makes completion
                impractical, Webnoia may request a revised schedule or terminate
                the project in accordance with the applicable Client Service
                Agreement.
              </p>

              <h2>7. Revisions</h2>
              <p>
                Projects include <strong>2 rounds of revisions</strong> within
                the original scope unless otherwise agreed.
              </p>
              <p>
                Additional revisions and scope changes are treated as Change
                Requests and may be billed separately.
              </p>

              <h2>8. After Final Delivery</h2>
              <p>
                Once the project has been completed, accepted, and delivered or
                deployed:
              </p>
              <ul className="list-disc pl-6">
                <li>
                  Refunds are generally not available for completed work.
                </li>
                <li>
                  The agreed{" "}
                  <strong>2-month post-delivery bug-fix/support period</strong>{" "}
                  remains applicable.
                </li>
                <li>
                  New features, redesigns, content changes, integrations, or
                  other new requirements are billed separately or handled under
                  a maintenance plan.
                </li>
              </ul>

              <h2>9. Non-Refundable Third-Party Costs</h2>
              <p>The following may be non-refundable once incurred:</p>
              <ul className="list-disc pl-6">
                <li>Domain registration or renewal</li>
                <li>Hosting charges</li>
                <li>Vercel or other infrastructure charges</li>
                <li>Cloudflare or similar services</li>
                <li>Payment gateway fees</li>
                <li>Third-party software or licences</li>
                <li>Plugins and paid APIs</li>
                <li>Stock assets</li>
                <li>Other third-party purchases made for the project</li>
              </ul>
              <p>
                Where Webnoia purchases a third-party service on the
                Client&apos;s behalf, the Client remains responsible for the
                provider&apos;s applicable terms and charges.
              </p>

              <h2>10. Maintenance Plans</h2>
              <p>
                Webnoia may provide ongoing maintenance under a separate plan.
              </p>
              <p>Starting prices are:</p>
              <div className="w-full overflow-x-auto my-6">
                <table className="min-w-[460px] w-full">
                  <thead>
                    <tr>
                      <th>Plan</th>
                      <th>Starting price</th>
                      <th>General purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Essential</td>
                      <td>₹3,000/month</td>
                      <td>Small business and landing websites</td>
                    </tr>
                    <tr>
                      <td>Standard</td>
                      <td>₹6,000/month</td>
                      <td>Active business websites</td>
                    </tr>
                    <tr>
                      <td>Premium</td>
                      <td>₹10,000/month</td>
                      <td>E-commerce and higher-maintenance websites</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Exact scope, hours, response times, updates, backups,
                monitoring, content changes, and exclusions will be defined in
                the applicable maintenance agreement.
              </p>
              <p>
                Maintenance fees are separate from project development fees
                unless explicitly stated otherwise.
              </p>

              <h2>11. Refund Processing</h2>
              <p>
                Approved refunds will generally be processed within{" "}
                <strong>14 business days</strong> after the refund amount has
                been confirmed.
              </p>
              <p>
                The time taken for funds to appear may depend on the payment
                method or financial institution.
              </p>

              <h2>12. How to Request a Refund or Cancellation</h2>
              <p>Requests should be sent to:</p>
              <p>
                <strong>
                  <a href="mailto:webnoiaofficial@gmail.com">
                    webnoiaofficial@gmail.com
                  </a>
                </strong>
              </p>
              <p>Please include:</p>
              <ul className="list-disc pl-6">
                <li>Client name</li>
                <li>Business name, if applicable</li>
                <li>Project name</li>
                <li>Invoice number, if available</li>
                <li>Reason for cancellation/refund</li>
                <li>Relevant payment details</li>
              </ul>
              <p>
                Webnoia will review the request against the applicable Client
                Service Agreement and this Policy.
              </p>

              <h2>13. Governing Law</h2>
              <p>
                This Policy is governed by the applicable laws of India.
              </p>
              <p>
                Subject to applicable law, disputes will be subject to the
                jurisdiction of the competent courts in{" "}
                <strong>Neral, Maharashtra, India</strong>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
