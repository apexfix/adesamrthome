import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { DoorAction, LockSelection } from "@/components/LockSelection";
import { INSTALL_ONLY_PRICES, siteUrl } from "@/lib/seoData";
import { packages } from "@/lib/installedPackages";

const pageUrl = `${siteUrl}/smart-lock-supply-installation-adelaide`;

const fromPrice = packages[0].price;
const { compact, mortise } = INSTALL_ONLY_PRICES;

export const metadata: Metadata = {
  title: `Smart Locks Adelaide | Installed from $${fromPrice}`,
  description:
    `Compare ORVIBO, Lockin and Kaadas smart locks from $${fromPrice} with standard Adelaide installation. Send door photos for a free fit check before booking.`,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Smart Locks Supplied & Installed in Adelaide",
    description:
      `Compare ORVIBO, Lockin and Kaadas smart lock packages from $${fromPrice}, with a free door compatibility check before booking.`,
    url: pageUrl,
    siteName: "ADE Smart Home",
    images: [
      {
        url: "/img/products/lockin-sv40/real-install-03.jpg",
        width: 1200,
        height: 1600,
        alt: "Lockin smart lock supplied and installed on an Adelaide home",
      },
    ],
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Smart Locks Adelaide | Installed from $${fromPrice}`,
    description:
      `Installed-price smart lock options from $${fromPrice} with an Adelaide door compatibility check.`,
    images: ["/img/products/lockin-sv40/real-install-03.jpg"],
  },
};

const faqs = [
  {
    question: "Do the listed prices include installation?",
    answer:
      "Yes. Each all-inclusive package price includes the selected smart lock and standard installation after we confirm the lock is suitable for your door. For new orders, ADE-supplied locks have a two-year hardware warranty from activation, with free on-site hardware service for covered faults during the first six months when we install the lock. Earlier written terms remain valid for those purchases. Unusual door construction, extensive modification or repair work is discussed and quoted first.",
  },
  {
    question: "How do I know which smart lock fits my door?",
    answer:
      "Send clear photos of both sides of the door, the current lock, the door edge and the door frame. We review the door material, thickness, existing cut-out and available clearance before recommending a model.",
  },
  {
    question: "Which smart lock is best if I do not need a camera?",
    answer:
      "Consider the ORVIBO S2 or C1 for fingerprint and PIN access. The Lockin X9 also offers NFC, while the SV40 adds finger-vein recognition and a push-pull design. Send a photo of the existing lock so we can check the fit.",
  },
  {
    question: "Can you install a smart lock I bought from another seller?",
    answer:
      "Yes, for compatible customer-supplied locks. Send the exact model or product listing, along with photos of both sides of the door, the door edge and the frame. We confirm likely compatibility, scope and price before booking.",
  },
  {
    question: "Which models include a camera or video doorbell?",
    answer:
      "The S6 Max includes dual cameras and remote video calling. The V5 Max includes a 2K camera and built-in video doorbell. The Kaadas K70 SE combines an HD front camera, built-in doorbell, visitor communication and a 4.94-inch indoor display.",
  },
  {
    question: "What happens after installation?",
    answer:
      "We test the lock, explain normal operation and help with basic app, passcode and user setup where supported. Local after-sales assistance is available for installation and setup questions.",
  },
];

export default function SupplyInstallationPage() {
  const packageOffers = packages.map((item) => {
    const productUrl = `${siteUrl}/products/${item.slug}`;
    const offer = {
      "@type": "Offer",
      price: item.price,
      priceCurrency: "AUD",
      itemCondition: "https://schema.org/NewCondition",
      url: productUrl,
      seller: {
        "@id": `${siteUrl}/#business`,
      },
      areaServed: {
        "@type": "City",
        name: "Adelaide",
        addressRegion: "SA",
        addressCountry: "AU",
      },
    };

    return {
      ...offer,
      itemOffered: {
        "@type": "Service",
        "@id": `${productUrl}#installation-package`,
        name: `${item.name} supply and installation`,
        serviceType: "Smart lock supply and standard installation",
        provider: { "@id": `${siteUrl}/#business` },
        description: `${item.name} Adelaide package with the smart lock and standard installation. ${item.inclusionText}.`,
        image: `${siteUrl}${item.image}`,
        brand: {
          "@type": "Brand",
          name: item.brand,
        },
        category: "Smart Lock",
        offers: offer,
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Standard Adelaide installation",
            value: "Included",
          },
          {
            "@type": "PropertyValue",
            name: "Local warranty",
            value: item.warrantyText,
          },
        ],
      },
    };
  });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Smart Lock Supply and Installation Adelaide",
    serviceType: "Smart lock supply and installation",
    url: pageUrl,
    description:
      "Installed-price smart lock packages with door compatibility assessment, professional installation and basic setup across Adelaide.",
    provider: {
      "@id": `${siteUrl}/#business`,
    },
    areaServed: {
      "@type": "City",
      name: "Adelaide",
      addressRegion: "SA",
      addressCountry: "AU",
    },
    offers: packageOffers,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
        name: "Smart Locks Supplied and Installed Adelaide",
        item: pageUrl,
      },
    ],
  };

  return (
    <main className="studio studio-prices">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="price-intro studio-width">
        <div>
          <h1>Installed smart lock prices</h1>
          <p>From ${fromPrice} including the lock, standard fitting in Adelaide and setup. If the old lock has left large holes, send a photo so we can price any extra work first.</p>
          <DoorAction text="Get a quote with photos" />
        </div>
        <aside id="installation-only">
          <h2>Already have a lock?</h2>
          <p>Standard fitting for compatible locks you supply</p>
          <dl><div><dt>Compact lock</dt><dd>${compact}</dd></div>
            <div><dt>Full-size 6068 mortise</dt><dd>${mortise}</dd></div></dl>
          <Link className="text-action" href="/smart-lock-installation-only-adelaide">See installation only <ArrowRight size={17}/></Link>
        </aside>
      </section>
      <LockSelection compare />
      <section className="studio-width price-faq" id="faq">
        <h2>Before you book</h2>
        <div>{faqs.map(item => <details key={item.question}>
          <summary>{item.question}<Plus size={18}/></summary><p>{item.answer}</p>
        </details>)}</div>
      </section>
      <ContactForm initialService="supply-install" />
    </main>
  );
}
