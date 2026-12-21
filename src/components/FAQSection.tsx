import Link from "next/link";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "Will the new lock cover the holes in my door?",
    answer: "It depends on where the old handle and deadbolt sit. Send a photo of each side of the door and the latch edge. Leave the old lock in place.",
  },
  {
    question: "What if I have a security screen door?",
    answer: "We need to check that the handles won’t hit each other. A side photo showing the gap between the two doors helps us choose a lock.",
  },
  {
    question: "Can you fit a lock on an aluminium door?",
    answer: "Often, yes. The narrow strip beside the glass needs enough room for the lock body. A photo with a tape measure across that strip helps.",
  },
  {
    question: "Can I bring my own lock?",
    answer: "Yes. Send the model number or a shop link before you buy. For imported locks we also check whether the app works in Australia.",
  },
  {
    question: "How long will you need at my place?",
    answer: "Allow one to two hours for a standard fitting. If the door needs new cut-outs or repairs, it can take longer.",
  },
  {
    question: "How do I get in if the battery goes flat?",
    answer: "Depending on the model, you can use a backup key or connect a power bank to the outside of the lock. We’ll show you which method works on yours.",
  },
  {
    question: "What warranty do you provide?",
    answer:
      "ADE-supplied locks have a two-year hardware warranty from activation for confirmed manufacturing defects. For locks we install, covered hardware faults receive a free on-site visit during the first six months. After that, arrange a return for free assessment or a paid A$200 including GST on-site visit. We provide lifetime settings and app help by SMS and email. Existing written terms and Australian Consumer Law rights remain unaffected. See Warranty & Returns for full terms.",
  },
];

export function FAQSection({ quoteHref = "/contact#quote" }: { quoteHref?: string }) {
  const displayedFaqs = faqs;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: displayedFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-20 border-y border-zinc-900 bg-black py-20 text-white md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto max-w-[1500px] px-5 md:px-8 xl:px-10">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold md:text-5xl">
            {"Before we visit"}
          </h2>

        </div>

        <div className="mt-10 divide-y divide-zinc-800 border-y border-zinc-800">
          {displayedFaqs.map((faq, index) => (
            <details key={faq.question} data-faq open={index === 0} className="group open:bg-white/[0.035]">
              <summary className="flex min-h-16 w-full cursor-pointer list-none items-center justify-between gap-6 py-6 text-left">
                <span className="text-base font-semibold text-white md:text-lg">{faq.question}</span>{" "}
                <span className="glass-control flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-[#d9b98f]" aria-hidden="true"><Plus className="h-4 w-4 transition-transform group-open:rotate-45" /></span>
              </summary>
              <div className="max-w-[70ch] pb-6 pr-12"><p className="leading-7 text-zinc-400">{faq.answer}</p></div>
            </details>
          ))}
        </div>

        <Link href={quoteHref} className="mt-8 inline-flex items-center rounded px-5 py-3 font-semibold">
          Ask about your door
        </Link>
      </div>
    </section>
  );
}
