import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquareText } from "lucide-react";
import {
  businessInfo,
  deliveryAndReturnsUrl,
  siteUrl,
} from "@/lib/seoData";

export const metadata: Metadata = {
  title: "Delivery, Returns and Warranty",
  description:
    "Delivery, cancellation, return and warranty information for ADE Smart Home smart lock supply and installation packages in Adelaide.",
  alternates: { canonical: deliveryAndReturnsUrl },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Delivery, Returns and Warranty | ADE Smart Home",
    description:
      "Delivery, cancellation, return and warranty information for ADE Smart Home installation packages.",
    url: deliveryAndReturnsUrl,
    siteName: "ADE Smart Home",
    images: [{ url: "/img/og/ade-smart-home-adelaide.jpg", width: 1200, height: 630 }],
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Delivery, Returns and Warranty",
    description:
      "Delivery, cancellation, return and warranty information for ADE Smart Home installation packages.",
    images: ["/img/og/ade-smart-home-adelaide.jpg"],
  },
};

const sections = [
  {
    title: "How supplied locks are delivered",
    content: [
      "ADE Smart Home supplies smart locks as part of an all-inclusive Adelaide installation package. After door compatibility, scope and price are confirmed, we bring the selected lock to the agreed installation address for the booked appointment. We do not operate a separate postal shipping service for these packages.",
      "Standard local delivery is included in the advertised all-inclusive package price. Work outside the standard service area, unusual access requirements or a changed installation address must be confirmed before the booking.",
    ],
  },
  {
    title: "Before installation",
    content: [
      "Contact us as soon as possible if you need to cancel or reschedule. Any cancellation, refund or change is assessed against the confirmed quote, work already completed, products specially ordered for the job and the condition of any supplied lock.",
      "A lock that has not been installed or configured may be eligible for return after assessment. Contact us before returning or handing over any product so we can confirm the next step.",
    ],
  },
  {
    title: "After installation",
    content: [
      "A smart lock that has been installed, fitted to a door or configured is not automatically eligible for a change-of-mind return. If there is a product fault, installation concern or the supplied package is not as described, contact us promptly so we can inspect the issue and arrange an appropriate remedy where required.",
      "Nothing on this page excludes, restricts or modifies rights and remedies that cannot be excluded under the Australian Consumer Law.",
    ],
  },
  {
    title: "Customer-supplied smart locks",
    content: [
      "For installation-only work, the customer remains responsible for obtaining the correct and complete product. Product returns, missing parts and manufacturer warranty claims generally remain with the original seller or manufacturer. ADE Smart Home remains responsible for the installation services described in the accepted quote.",
    ],
  },
  {
    title: "ADE Smart Home hardware warranty and support",
    content: [
      "Warranty provider: ADE Smart Home, 180 Franklin St, Adelaide SA 5000. Text / SMS: 0431 060 390. Email: info@adesmarthome.com.au. Please use SMS or email for support; we do not provide a telephone help line.",
      "For smart locks supplied by ADE Smart Home under this policy, the voluntary hardware warranty lasts two years from activation. It covers confirmed manufacturing defects in hardware parts. ADE Smart Home will repair or replace a covered part at no charge after assessment.",
      "Ordinary battery depletion or replacement and cosmetic wear are not covered by this voluntary hardware warranty. Your rights under the Australian Consumer Law remain unaffected.",
      "During the first six months after activation, a lock installed by ADE Smart Home with a confirmed covered hardware fault qualifies for a free on-site visit within our Adelaide service area. This hardware visit does not include help downloading an app, adding faces or fingerprints, or changing settings.",
      "After six months, contact us to arrange a return for free assessment, or choose a paid on-site visit at A$200 including GST per visit. We will explain the available options before any visit. This service choice does not limit any remedy you are entitled to under the Australian Consumer Law.",
      "For as long as you own the lock, ADE Smart Home provides remote help with settings and app questions by SMS and email.",
      "To make a claim, write to info@adesmarthome.com.au or ADE Smart Home, 180 Franklin St, Adelaide SA 5000, or text 0431 060 390. Include your invoice or order details, lock model, activation date, a description of the problem and clear photos or video where useful. We will assess the claim and explain the repair or replacement and service options. Contact us before returning a lock so we can provide return instructions. Do not remove a lock from your door before we have discussed a safe next step.",
      "For a voluntary warranty claim, the customer initially pays any postage to send a lock for assessment. If we confirm a covered manufacturing defect, ADE Smart Home will reimburse reasonable postage agreed with us in advance and pay for returning the repaired or replacement part. Email the postage receipt to info@adesmarthome.com.au to claim reimbursement. If the fault is not covered, we will discuss any return postage before sending the lock back. The first-six-month covered hardware visit is free; a visit chosen after six months costs A$200 including GST. Any costs we must bear under the Australian Consumer Law remain our responsibility regardless of these voluntary-warranty arrangements.",
      "This policy applies to new ADE Smart Home supplied-lock orders accepted from its publication date. Any earlier written warranty or accepted quote remains in force for that purchase. Installation-only customers should claim the hardware warranty from their original seller or manufacturer; ADE Smart Home remains responsible for its installation work. Our 12-month workmanship warranty is separate from this hardware policy.",
      "Nothing in this policy excludes, restricts or modifies any consumer guarantee or remedy under the Australian Consumer Law.",
    ],
  },
];

const mandatoryConsumerGuaranteeText = [
  "Our goods and services come with guarantees that cannot be excluded under the Australian Consumer Law. For major failures with the service, you are entitled:",
  "to cancel your service contract with us; and",
  "to a refund for the unused portion, or to compensation for its reduced value.",
  "You are also entitled to choose a refund or replacement for major failures with goods.",
  "If a failure with the goods or a service does not amount to a major failure, you are entitled to have the failure rectified in a reasonable time. If this is not done you are entitled to a refund for the goods and to cancel the contract for the service and obtain a refund of any unused portion.",
  "You are also entitled to be compensated for any other reasonably foreseeable loss or damage from a failure in the goods or service.",
];

const policySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${deliveryAndReturnsUrl}#webpage`,
      url: deliveryAndReturnsUrl,
      name: "Delivery, Returns and Warranty",
      description:
        "Delivery, cancellation, return and warranty information for ADE Smart Home smart lock supply and installation packages in Adelaide.",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#business` },
      inLanguage: "en-AU",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Delivery, Returns and Warranty",
          item: deliveryAndReturnsUrl,
        },
      ],
    },
  ],
};

export default function DeliveryAndReturnsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 pt-28 text-white md:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(policySchema) }}
      />
      <header className="border-b border-zinc-800">
        <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-16">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#c5a47e]">
            ADE Smart Home
          </p>
          <h1 className="max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
            Delivery, Returns and Warranty
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400 md:text-lg">
            How supplied smart locks reach your Adelaide installation appointment, and what to do
            when a booking, product or completed installation needs attention.
          </p>
          <p className="mt-4 text-sm text-zinc-400">Last updated: 4 December 2026</p>
        </div>
      </header>

      <div className="container mx-auto grid gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1fr_320px] lg:gap-16">
        <div className="max-w-3xl space-y-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-black tracking-tight text-white">{section.title}</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-400 md:text-base">
                {section.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <section aria-labelledby="consumer-guarantees">
            <h2 id="consumer-guarantees" className="text-2xl font-black tracking-tight text-white">Australian Consumer Law guarantees</h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-300 md:text-base">
              <p>{mandatoryConsumerGuaranteeText[0]}</p>
              <ul className="list-disc space-y-1 pl-6">
                <li>{mandatoryConsumerGuaranteeText[1]}</li>
                <li>{mandatoryConsumerGuaranteeText[2]}</li>
              </ul>
              {mandatoryConsumerGuaranteeText.slice(3).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        </div>

        <aside className="h-fit border border-zinc-800 bg-black p-6 md:p-8 lg:sticky lg:top-28">
          <h2 className="text-lg font-bold text-white">Need help with an order?</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            Send the lock model, installation address and a short description. SMS or email works
            best while we are on site.
          </p>
          <div className="mt-6 space-y-3">
            <a
              href={`mailto:${businessInfo.email}?subject=Delivery%20or%20return%20enquiry`}
              className="flex min-h-12 items-center gap-3 border border-zinc-800 px-4 text-sm font-bold text-white transition-colors hover:border-[#c5a47e] hover:text-[#c5a47e]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email us
            </a>{" "}
            <a
              href={`sms:${businessInfo.phoneInternational}?body=Hi%20ADE%20Smart%20Home%2C%20I%20need%20help%20with%20a%20delivery%2C%20booking%20or%20return.`}
              className="flex min-h-12 items-center gap-3 border border-zinc-800 px-4 text-sm font-bold text-white transition-colors hover:border-[#c5a47e] hover:text-[#c5a47e]"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Text 0431060390
            </a>
          </div>
          <Link
            href="/smart-lock-supply-installation-adelaide"
            className="mt-6 inline-flex text-sm font-bold text-[#c5a47e] hover:text-white"
          >
            View supplied lock packages
          </Link>
        </aside>
      </div>
    </main>
  );
}
