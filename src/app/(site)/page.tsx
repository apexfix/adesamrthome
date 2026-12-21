import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FAQSection } from "@/components/FAQSection";
import { DoorStories } from "@/components/DoorStories";
import { DoorAction, LockSelection } from "@/components/LockSelection";
import { packages } from "@/lib/installedPackages";
import { INSTALLER, businessInfo, smsHref, INSTALL_ONLY_PRICES, siteUrl } from "@/lib/seoData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Smart Lock Supply & Installation Adelaide | ADE Smart Home" },
  description:
    "Smart lock supply + install from $599 across Adelaide metro. Free remote door check, no deposit, app and fingerprint setup on site. Text 0431 060 390.",
  alternates: {
    canonical: siteUrl,
    languages: {
      "x-default": siteUrl,
      "en-AU": siteUrl,
    },
  },
  openGraph: {
    title: "Smart Lock Supply & Installation Adelaide | ADE Smart Home",
    description:
      "Smart lock supply + install packages from $599 across Adelaide metro. Free remote door check and no deposit.",
    url: siteUrl,
    siteName: "ADE Smart Home",
    images: [
      {
        url: "/img/og/ade-smart-home-adelaide.jpg",
        width: 1200,
        height: 630,
        alt: "ADE Smart Home smart lock installation in Adelaide",
      },
    ],
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Lock Supply & Installation Adelaide | ADE Smart Home",
    description:
      "Smart lock supply and installation, and installation-only service for locks you already own, across Adelaide.",
    images: ["/img/og/ade-smart-home-adelaide.jpg"],
  },
};

export default function Home() {
  return (
    <main className="studio">
      <section className="studio-width opening">
        <h1>Smart lock installation in Adelaide</h1>
        <DoorStories />
        <div className="estimate">
          <Link href="/smart-lock-supply-installation-adelaide">Lock and installation <strong>from ${packages[0].price}</strong><ArrowRight size={18}/></Link>
          <p>Choose a lock and we’ll fit it, set up the app and show you how to add another person.</p>
          <Link href="/smart-lock-installation-only-adelaide">Fitting your own lock <strong>from ${INSTALL_ONLY_PRICES.compact}</strong><ArrowRight size={18}/></Link>
          <p>Standard fitting is ${INSTALL_ONLY_PRICES.compact} for a compact lock or ${INSTALL_ONLY_PRICES.mortise} for a full-size 6068 mortise lock.</p>
          <div className="photo-request">
            <h2>Will it fit my door?</h2>
            <p>Send {INSTALLER.name} two photos, one facing the door and one showing the latch on the edge. Include your suburb for a quote.</p>
            <DoorAction text="Send door photos" />
            <a href={smsHref()}>SMS {businessInfo.phoneDisplay}</a>
          </div>
        </div>
      </section>
      <LockSelection />
      <section className="local-work" id="installations">
        <div className="studio-width">
          <figure>
            <Image src="/img/adelaide/eastwood-entrance.jpg" alt="A house entrance in Adelaide, South Australia" width={768} height={1024} sizes="(max-width:760px) 86vw, 310px"/>
            <figcaption>Adelaide, South Australia · <a href="https://commons.wikimedia.org/wiki/File:House_in_Adelaide,_South_Australia.jpg">Michael Coghlan</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></figcaption>
          </figure>
          <div>
            <h2>Where we work</h2>
            <p>We fit smart locks across Adelaide metro. If you have a screen door, send a side view too. We’ll check there’s room for the new handle when both doors are shut.</p>
            <Link className="text-action" href="/service-areas">Check your suburb <ArrowRight size={18}/></Link>
            <h3>From recent installations</h3>
            <Link href="/blog/dessmann-imported-chinese-smart-lock-adelaide">Fitting a Dessmann bought overseas</Link>
            <Link href="/blog/philips-easykey-bunnings-special-cnc-solution">Making a new strike plate for a Philips EasyKey</Link>
            <Link href="/blog/ezviz-dl05-retrofit-adelaide">Replacing an old lock with an EZVIZ DL05</Link>
            <Link className="text-action" href="/gallery">More installation photos <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>
      <ContactForm />
      <FAQSection quoteHref="#quote" />
      <nav className="studio-width other-work" aria-label="More Adelaide services">
        <Link href="/about">About ADE Smart Home</Link>
        <Link href="/airbnb-smart-lock-installation-adelaide">Airbnb hosts</Link>
        <Link href="/property-manager-smart-lock-installation-adelaide">Property managers</Link>
        <Link href="/new-home-smart-lock-installation-adelaide">New homes</Link>
      </nav>
    </main>
  );
}
