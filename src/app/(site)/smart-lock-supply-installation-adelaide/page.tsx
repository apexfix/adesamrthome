import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Check,
  DoorOpen,
  Fingerprint,
  PackageCheck,
  MessageSquareText,
  ScanFace,
  ShieldCheck,
  Smartphone,
  Wifi,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { InstallationInclusions } from "@/components/InstallationInclusions";
import {
  INSTALL_ONLY_PRICES,
  businessInfo,
  siteUrl,
} from "@/lib/seoData";

import { localProducts } from "@/lib/localProducts";
import { getOptionalPrice } from "@/lib/productPricing";
import type { Product } from "@/types";

const pageUrl = `${siteUrl}/smart-lock-supply-installation-adelaide`;

const featured = [
  {
    name: "Lockin X9",
    brand: "Lockin",
    slug: "lockin-x9-smart-lock",
    label: "Everyday value",
    bestFor: "Simple, reliable keyless entry",
    image: "/img/products/lockin-x9/real-install-02.jpg",
    imageAlt: "Lockin X9 smart lock installed on an Adelaide door",
    inclusionText: "Lock + standard installation + 2-year local warranty",
    warrantyText: "2 years hardware",
    features: ["Fingerprint", "PIN and NFC", "App and Bluetooth", "Physical backup key"],
  },
  {
    name: "Lockin SV40",
    brand: "Lockin",
    slug: "lockin-sv40-smart-lock",
    label: "Popular upgrade",
    bestFor: "Fast finger-vein access",
    image: "/img/products/lockin-sv40/real-install-03.jpg",
    imageAlt: "Lockin SV40 smart lock installed on an Adelaide door",
    inclusionText: "Lock + standard installation + local product support",
    warrantyText: "2 years hardware",
    features: ["Finger-vein recognition", "Push-pull design", "PIN, NFC and app", "Auto-lock convenience"],
  },
  {
    name: "Lockin OLA Slim",
    brand: "Lockin",
    slug: "lockin-ola-slim-smart-lock",
    label: "Narrow-frame option",
    bestFor: "Keyless entry on compatible narrow-frame doors",
    image: "/img/products/lockin-ola-slim/product/ola-slim-single-side.png",
    imageAlt: "Lockin OLA Slim single-side fingerprint smart lock in black",
    imageFit: "contain",
    inclusionText: "Lock + standard installation + local product support",
    warrantyText: "2 years hardware",
    features: ["Exterior fingerprint", "PIN and temporary codes", "Compatible NFC cards", "Bluetooth app access"],
  },
  {
    name: "Lockin S6 Max",
    brand: "Lockin",
    slug: "lockin-s6-max-smart-lock",
    label: "Advanced security",
    bestFor: "Face ID and front-door video",
    image: "/img/products/lockin-s6-max/real-install-04.jpg",
    imageAlt: "Lockin S6 Max smart lock installed on an Adelaide door",
    inclusionText: "Lock + standard installation + 2-year local warranty",
    warrantyText: "2 years hardware",
    features: ["3D face recognition", "Finger-vein access", "Dual cameras", "Remote video calling"],
  },
  {
    name: "Lockin V5 Max",
    brand: "Lockin",
    slug: "lockin-v5-max-smart-lock",
    label: "Flagship choice",
    bestFor: "Premium biometrics and HomeKit",
    image: "/img/products/lockin-v5-max/real-install-04.jpg",
    imageAlt: "Lockin V5 Max smart lock installed on an Adelaide door",
    inclusionText: "Lock + standard installation + 2-year local warranty",
    warrantyText: "2 years hardware",
    features: ["Palm-vein recognition", "3D Face ID", "2K video doorbell", "Apple HomeKit"],
  },
  {
    name: "Kaadas K70 SE",
    brand: "Kaadas",
    slug: "kaadas-k70-se-smart-lock",
    label: "Kaadas flagship",
    bestFor: "Face ID, integrated Wi-Fi and indoor display",
    image: "/img/products/kaadas-k70-se/product/kaadas-k70-se-product-01.png",
    imageAlt: "Kaadas K70 SE exterior and interior smart lock panels",
    imageFit: "contain",
    inclusionText: "Lock + standard installation + local product support",
    warrantyText: "2 years hardware",
    features: ["3D face recognition", "FPC fingerprint sensor", "Integrated 2.4 GHz Wi-Fi", "4.94-inch indoor display"],
  },
  {
    name: "ORVIBO S2",
    brand: "ORVIBO",
    slug: "orvibo-s2-smart-lock-installation-adelaide",
    label: "Gold lever",
    bestFor: "Slim black panels with gold handles",
    imageFit: "contain",
    inclusionText: "Lock + standard installation + local product support",
    warrantyText: "2 years hardware",
    features: ["Fingerprint and PIN", "Card access", "Mechanical backup key"],
  },
  {
    name: "ORVIBO C1",
    brand: "ORVIBO",
    slug: "orvibo-c1-smart-lock-installation-adelaide",
    label: "Black lever",
    bestFor: "Straight lever with a touch keypad",
    imageFit: "contain",
    inclusionText: "Lock + standard installation + local product support",
    warrantyText: "2 years hardware",
    features: ["Fingerprint and PIN", "Card access", "Straight lever handle"],
  },
  {
    name: "Lockin Veno Pro",
    brand: "Lockin",
    slug: "lockin-veno-pro-smart-lock",
    label: "Video doorbell",
    bestFor: "See visitors and unlock with your palm",
    imageFit: "contain",
    inclusionText: "Lock + standard installation + local product support",
    warrantyText: "2 years hardware",
    features: ["Palm vein and fingerprint", "2K video doorbell", "32 GB local storage"],
  },
];

// Match the installed price, including models also offered as lock-only.
const packages = featured.map(item => {
  const product: Product | undefined = localProducts.find(entry => entry.slug === item.slug);
  if (!product) throw new Error(`Missing package: ${item.slug}`);
  const amount = product.price_includes_installation === false ? product.installed_price : product.prices?.price;
  const price = getOptionalPrice(product, amount);
  const cover = product.images?.[0];
  const image = item.image ?? cover?.src;
  if (!price || !image) throw new Error(`Incomplete package: ${item.slug}`);
  return { ...item, image, imageAlt: item.imageAlt ?? cover?.alt ?? item.name, price: Number(price) };
}).sort((a, b) => a.price - b.price);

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

const priorities = [
  {
    icon: Fingerprint,
    title: "Everyday keyless entry",
    choice: "Lockin X9",
    detail:
      "Includes the Lockin X9, standard installation and a 2-year local warranty. A practical choice for fingerprint, PIN, NFC and app access.",
  },
  {
    icon: Smartphone,
    title: "Fast family access",
    choice: "Lockin SV40",
    detail:
      "Includes the Lockin SV40, standard installation and a two-year hardware warranty from activation. Finger-vein recognition and a push-pull body make entry quick and simple.",
  },
  {
    icon: ScanFace,
    title: "Face recognition",
    choice: "Lockin S6 Max",
    detail:
      "Includes the Lockin S6 Max, standard installation and a 2-year local warranty. It combines 3D Face ID, finger-vein access and dual cameras.",
  },
  {
    icon: Camera,
    title: "Premium connected entry",
    choice: "Lockin V5 Max",
    detail:
      "Includes the Lockin V5 Max, standard installation and a 2-year local warranty. Palm vein, 3D Face ID, a 2K video doorbell and Apple HomeKit.",
  },
  {
    icon: Wifi,
    title: "Integrated Wi-Fi",
    choice: "Kaadas K70 SE",
    detail:
      "Includes the Kaadas K70 SE and standard installation. It combines 3D face recognition, FPC fingerprint access, an HD camera and a 4.94-inch indoor display.",
  },
];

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
    <main className="bg-black text-white">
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

      <section className="relative flex min-h-[650px] items-end overflow-hidden bg-black pt-28 text-white md:min-h-[720px] md:items-center">
        <Image
          src="/img/products/lockin-sv40/real-install-03.jpg"
          alt="Lockin smart lock supplied and installed on an Adelaide entry door"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8 md:pb-20 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b98f]">
            Adelaide installed-price packages
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            Smart Locks Supplied{" "}
            <span className="block text-[#d9b98f]">and Installed in Adelaide</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-200 md:text-lg">
            From ${fromPrice} for the lock, standard Adelaide installation and setup.
            Send door photos for a free fit check. We confirm the price before you book.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="#packages"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#d9b98f] px-6 text-sm font-bold text-black transition-colors hover:bg-white"
            >
              Compare Installed Packages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>{" "}
            <Link
              href="#quote"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/60 bg-black/30 px-6 text-sm font-bold text-white transition-colors hover:bg-white hover:text-black"
            >
              Check My Door
              <DoorOpen className="h-4 w-4" aria-hidden="true" />
            </Link>{" "}
            <Link
              href="/smart-lock-installation-only-adelaide"
              className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-sm font-bold text-white hover:text-[#d9b98f]"
            >
              Already bought a lock? Fitting from ${compact}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>{" "}
            <a
              href={`sms:${businessInfo.phoneInternational}?body=Hi%20ADE%20Smart%20Home%2C%20I%20would%20like%20a%20smart%20lock%20quote.`}
              className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-sm font-bold text-white hover:text-[#d9b98f]"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Text {businessInfo.phoneDisplay}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/25 pt-5 text-xs text-zinc-200">
            {[
              `Supply + install from $${fromPrice}`,
              "Lock + standard installation",
              "ORVIBO, Lockin and Kaadas",
              `Compact lock fitting $${compact}`,
              `Standard 6068 fitting $${mortise}`,
            ].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {item}{" "}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 border-b border-zinc-800 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b98f]">
              Installed-price range
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">Compare installed smart lock prices</h2>
            <p className="mt-5 text-base leading-7 text-zinc-300">
              Every displayed package price includes the selected smart lock and standard Adelaide
              installation. It is not an installation-only fee. Warranty and support terms are
              shown by model, and any non-standard modification is explained and quoted first.
            </p>
          </div>

          <div className="mt-12 grid gap-px bg-zinc-800 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => (
              <article key={item.name} className="flex min-w-0 flex-col bg-black">
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className={item.imageFit === "contain" ? "object-contain p-5" : "object-cover"}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9b98f]">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-xl font-black">{item.name}</h3>
                  <p className="mt-1 text-sm text-zinc-300">{item.bestFor}</p>
                  <p className="mt-5 text-3xl font-black text-white">
                    ${item.price}
                    <span className="ml-2 text-xs font-semibold uppercase text-zinc-400">
                      installed
                    </span>
                  </p>
                  <p className="mt-2 text-xs font-medium leading-5 text-zinc-300">
                    {item.inclusionText}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-zinc-300">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/contact?service=supply-install&product=${encodeURIComponent(item.name)}#quote`}
                    className="mt-7 inline-flex min-h-12 items-center justify-center bg-[#d9b98f] px-4 text-sm font-bold text-black hover:bg-white"
                  >
                    Get a quote for {item.name}
                  </Link>
                  <Link
                    href={`/products/${item.slug}`}
                    className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 border border-zinc-600 px-4 text-sm font-bold transition-colors hover:bg-zinc-800 hover:text-white"
                  >
                    View {item.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InstallationInclusions />

      <section className="bg-zinc-950 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b98f]">
              Start with your priority
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">A simpler way to compare</h2>
          </div>

          <div className="mt-12 grid gap-px bg-zinc-800 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {priorities.map(({ icon: Icon, title, choice, detail }) => (
              <article
                key={title}
                className="bg-zinc-950 px-5 py-8 md:px-7"
              >
                <Icon className="h-7 w-7 text-[#d9b98f]" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#d9b98f]">
                  {title}
                </p>
                <h3 className="mt-3 text-lg font-black">{choice} · ${packages.find(item => item.name === choice)?.price} installed</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="installation-only"
        className="scroll-mt-24 border-y border-zinc-800 bg-zinc-950 py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b98f]">
              Installation only
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black md:text-5xl">
              Already bought a smart lock? We can install it.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300">
              Bought a Lockin, Philips, Aqara, Yale, Eufy or another smart lock elsewhere? Send
              the exact model listing and clear photos of your door. Compact lock fitting
              is ${compact} and full-size standard 6068 mortise fitting is ${mortise}, subject to a compatibility check.
              We confirm the installation scope before booking.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/smart-lock-installation-only-adelaide"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#d9b98f] px-6 text-sm font-bold text-black transition-colors hover:bg-white"
              >
                Request Installation Only
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>{" "}
              <a
                href={`sms:${businessInfo.phoneInternational}?body=Hi%20ADE%20Smart%20Home%2C%20I%20would%20like%20an%20installation-only%20quote.`}
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-zinc-600 px-6 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                Text {businessInfo.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid gap-px bg-zinc-800 sm:grid-cols-2">
            {[
              [
                "Your lock, your choice",
                "Customer-supplied smart locks are assessed on the actual model and door.",
              ],
              [
                "Other brands welcome",
                "We install compatible fingerprint, keypad, app and video smart locks.",
              ],
              [
                "Clear scope first",
                "Door material, existing holes and required modification are checked before booking.",
              ],
              [
                "Clear installation pricing",
                `Compact locks cost $${compact} to fit. Standard full-size 6068 mortise fitting costs $${mortise} after a door check.`,
              ],
            ].map(([title, detail]) => (
              <article key={title} className="bg-zinc-950 p-6">
                <Check className="h-6 w-6 text-[#d9b98f]" aria-hidden="true" />
                <h3 className="mt-4 font-black text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b98f]">
                Included service
              </p>
              <h2 className="mt-3 text-3xl font-black md:text-5xl">One package, a clear next step</h2>
              <p className="mt-5 text-base leading-7 text-zinc-400">
                We keep the process practical: check the door first, confirm the model and
                scope, then arrange installation. No online payment is required.
              </p>
            </div>

            <div className="grid gap-px bg-zinc-800 sm:grid-cols-2">
              {[
                { icon: DoorOpen, title: "Door assessment", detail: "Photos and key measurements checked before booking." },
                { icon: PackageCheck, title: "Lock supplied", detail: "The agreed smart lock model is included in the package price." },
                { icon: ShieldCheck, title: "Professional fitting", detail: "Careful preparation, alignment, testing and finishing." },
                { icon: Smartphone, title: "Basic setup", detail: "Passcode, users and supported app functions explained." },
              ].map(({ icon: Icon, title, detail }) => (
                <article
                  key={title}
                  className="bg-black p-6"
                >
                  <Icon className="h-6 w-6 text-[#d9b98f]" aria-hidden="true" />
                  <h3 className="mt-4 font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:items-center lg:px-12">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 lg:min-h-[440px]">
            <Image
              src="/img/smart-lock-door-measurement-requirements.png"
              alt="Door photos and measurements for choosing a supplied smart lock"
              fill
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-contain"
            />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b98f]">
              Free compatibility check
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">Send the door before choosing the lock</h2>
            <p className="mt-5 text-base leading-7 text-zinc-300">
              The best model depends on your door thickness, current lock position, door frame
              clearance and any security screen. Photos let us recommend an option that can be
              installed neatly and operate correctly.
            </p>
            <ul className="mt-7 space-y-4 text-sm leading-6 text-zinc-300">
              {[
                "Front and inside face of the door",
                "Current lock and handle position",
                "Door edge, lock body and door frame",
                "Door thickness and nearby screen-door clearance",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="#quote"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 bg-[#d9b98f] px-6 text-sm font-bold text-black hover:bg-white"
            >
              Send Door Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-800 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <ShieldCheck className="mx-auto h-8 w-8 text-[#d9b98f]" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-black md:text-5xl">Supply and installation FAQ</h2>
          </div>

          <div className="mt-10 border-y border-zinc-800">
            {faqs.map((faq) => (
              <details key={faq.question} data-faq className="group border-b border-zinc-800 last:border-b-0">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-left font-bold">
                  {faq.question}{" "}
                  <span className="text-xl font-normal text-[#d9b98f] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-zinc-300">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#d9b98f] hover:text-white"
            >
              View every available smart lock
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactForm initialService="supply-install" />
    </main>
  );
}
