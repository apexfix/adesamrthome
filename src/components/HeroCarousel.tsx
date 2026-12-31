import Link from "next/link";
import { ArrowRight, Check, MessageSquareText, Images, Tag } from "lucide-react";
import { INSTALL_ONLY_PRICES, PACKAGE_FROM_PRICE, businessInfo, smsHref } from "@/lib/seoData";
import { HeroMediaCarousel } from "@/components/HeroMediaCarousel";
import type { HeroSlide } from "@/lib/heroCarousel";
import { getOptionalPrice } from "@/lib/productPricing";
import type { Product } from "@/types";

export function HeroCarousel({ products }: { products: Product[] }) {
  function installedPrice(slug: string) {
    const product = products.find(item => item.slug === slug);
    const price = product && getOptionalPrice(product, product.prices?.price, true);
    return price ? `A$${price} with standard installation.` : "Ask for an installed quote.";
  }

  const slides: HeroSlide[] = [
    {
      id: "s2", title: "ORVIBO S2",
      description: installedPrice("orvibo-s2-smart-lock-installation-adelaide"),
      href: "/products/orvibo-s2-smart-lock-installation-adelaide",
      src: "/img/products/orvibo-s2/orvibo-s2-official-detail.png",
      alt: "Official ORVIBO S2 smart lock close-up with gold handle and keypad",
    },
    {
      id: "v5max", title: "Lockin V5 MAX",
      description: installedPrice("lockin-v5-max-smart-lock"),
      href: "/products/lockin-v5-max-smart-lock",
      src: "/img/hero/lockin-v5max-composition-v1.webp",
      alt: "Lockin V5 MAX black smart lock product composition",
    },
    {
      id: "x9", title: "Lockin X9",
      description: installedPrice("lockin-x9-smart-lock"),
      href: "/products/lockin-x9-smart-lock",
      src: "/img/hero/lockin-x9-composition-v1.webp",
      alt: "Lockin X9 black smart lock front and rear product composition",
    },
    {
      id: "installed", title: "See a V5 Max fitted in Adelaide",
      description: "How we fitted the lock to a 63 mm timber door.",
      href: "/blog/lockin-v5-max-63mm-timber-door-adelaide",
      src: "/img/installations/lockin-v5-max-63mm-timber-door-adelaide/lockin-v5-max-black-63mm-timber-door.webp",
      sizes: "(max-width: 639px) 165px, (max-width: 1023px) 225px, 440px",
      alt: "Black Lockin V5 Max installed on a 63 mm timber door in Adelaide",
    },
  ];
  return (
    <HeroMediaCarousel slides={slides}>
      <div className="hero-intro">
        <h1>Smart lock supply + install{" "}<span>in Adelaide, from ${PACKAGE_FROM_PRICE}</span></h1>
        <p className="hero-description">Includes the lock, fitting and setup. Already bought one? We fit imported locks and work with tricky door cut-outs.</p>
        <ul className="hero-promises">
          <li><Check size={16} aria-hidden="true" /><span>Free remote door check from your photos</span></li>
          <li><Check size={16} aria-hidden="true" /><span>No deposit or upfront payment</span></li>
          <li><Check size={16} aria-hidden="true" /><span>App, fingerprint and PIN set up with you on site</span></li>
        </ul>
        <div className="hero-primary-actions">
          <Link href="#quote" data-primary-quote className="hero-primary-cta"><Tag size={18} aria-hidden="true" /><span>Get a free quote</span></Link>{" "}
          <a href={smsHref("Hi ADE Smart Home, I would like a smart lock quote.")} data-contact="sms" className="hero-browse-cta"><MessageSquareText size={18} aria-hidden="true" /><span>Text {businessInfo.phoneDisplay}</span></a>
        </div>
        <div className="hero-secondary-links">
          <Link href="/gallery" className="hero-trust">
            <Images size={16} className="text-[#d9b98f]" aria-hidden="true" />
            <span>See our Adelaide installations</span>
          </Link>{" "}
          <Link href="/smart-lock-installation-only-adelaide" className="hero-install-link">Already have a lock? Installation only from ${INSTALL_ONLY_PRICES.deadbolt}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </HeroMediaCarousel>
  );
}
