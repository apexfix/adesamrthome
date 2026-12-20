"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  captureLeadAttribution,
  CONSENT_KEY, clearAttribution, readConsent, saveConsent, type Consent,
  trackEvent,
  trackMetaPageView,
} from "@/lib/analytics";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
const googleTagIds = [...new Set([measurementId, googleAdsId].filter(Boolean))];
const primaryGoogleTagId = googleAdsId || measurementId;

function getLinkLabel(link: HTMLAnchorElement): string {
  return (link.dataset.analyticsLabel || link.textContent || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
}

const configured = Boolean(primaryGoogleTagId || metaPixelId);
const settingsEvent = "ade-cookie-settings";

export function CookieSettings() {
  return configured ? (
    <button type="button" className="cursor-pointer underline" onClick={() => window.dispatchEvent(new Event(settingsEvent))}>
      Cookie settings
    </button>
  ) : null;
}

export function SiteAnalytics() {
  const [choice, setChoice] = useState<Consent | null | undefined>(undefined);
  const [editing, setEditing] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!configured) return;
    function sync() {
      const next = readConsent();
      setChoice(next);
      if (next !== "accepted") clearAttribution();
      for (const id of googleTagIds) {
        Reflect.set(window, "ga-disable-" + id, next !== "accepted");
      }
      window.fbq?.("consent", next === "accepted" ? "grant" : "revoke");
      window.gtag?.("consent", "update", {
        analytics_storage: next === "accepted" ? "granted" : "denied",
        ad_storage: next === "accepted" ? "granted" : "denied",
        ad_user_data: next === "accepted" ? "granted" : "denied",
        ad_personalization: next === "accepted" ? "granted" : "denied",
      });
    }
    function update(event: StorageEvent) {
      if (event.key === CONSENT_KEY || event.key === null) sync();
    }
    function edit() {
      trigger.current = document.activeElement as HTMLElement;
      setEditing(true);
    }
    sync();
    window.addEventListener(settingsEvent, edit);
    window.addEventListener("storage", update);
    window.addEventListener("ade-choice", sync);
    return () => {
      window.removeEventListener(settingsEvent, edit);
      window.removeEventListener("storage", update);
      window.removeEventListener("ade-choice", sync);
    };
  }, []);

  useEffect(() => {
    if (editing) panel.current?.focus();
  }, [editing]);

  function choose(value: Consent) {
    saveConsent(value);
    window.dispatchEvent(new Event("ade-choice"));
    setEditing(false);
    trigger.current?.focus();
    trigger.current = null;
  }

  return (
    <>
      {(choice === null || editing) && (
        <section ref={panel} tabIndex={-1} aria-label="Cookie settings"
          className="cookie-panel fixed bottom-[var(--mobile-contact-clearance)] left-3 right-3 z-[80] max-h-[55dvh] max-w-md overflow-auto rounded-xl border border-zinc-600 bg-zinc-950 p-4 text-sm leading-5 text-white shadow-xl md:bottom-5 md:left-auto md:right-5">
          <p>Allow Google and Meta cookies for analytics and ads?{" "}
            <a className="underline" href="/privacy-policy">Privacy policy</a>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(["declined", "accepted"] as const).map(value => (
              <button key={value} type="button" aria-pressed={choice === value}
                className="min-h-11 cursor-pointer rounded-md border border-[#d9b98f] font-semibold hover:bg-zinc-800 aria-pressed:bg-zinc-800"
                onClick={() => choose(value)}>{value === "accepted" ? "Accept" : "Decline"}</button>
            ))}
          </div>
        </section>
      )}
      {choice === "accepted" && <TrackingTags />}
    </>
  );
}

function TrackingTags() {
  const pathname = usePathname();
  const isFirstPageView = useRef(true);

  useEffect(() => {
    captureLeadAttribution();

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a");
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.getAttribute("href") || "";
      const label = getLinkLabel(link);
      const commonParameters = {
        link_text: label,
        page_path: window.location.pathname,
      };

      if (href.startsWith("sms:")) {
        trackEvent("sms_click", {
          ...commonParameters,
          contact_method: "sms",
        });
        return;
      }

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", commonParameters);
        return;
      }

      if (href.startsWith("mailto:")) {
        trackEvent("email_click", commonParameters);
        return;
      }

      try {
        const destination = new URL(link.href, window.location.origin);

        if (
          destination.origin === window.location.origin &&
          (destination.pathname === "/contact" || destination.hash === "#quote")
        ) {
          trackEvent("quote_click", {
            ...commonParameters,
            service: destination.searchParams.get("service"),
            product: destination.searchParams.get("product"),
          });
          return;
        }

        if (
          destination.origin === window.location.origin &&
          destination.pathname.startsWith("/products/")
        ) {
          trackEvent("product_click", {
            ...commonParameters,
            product_path: destination.pathname,
          });
        }
      } catch {
        // Ignore non-navigation href values.
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (isFirstPageView.current) {
      isFirstPageView.current = false;
      return;
    }

    trackEvent("page_view", {
      page_path: window.location.pathname,
      page_location: `${window.location.origin}${window.location.pathname}`,
      page_title: document.title,
    });
    trackMetaPageView();
  }, [pathname]);

  return (
    <>
      {primaryGoogleTagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryGoogleTagId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              var safePageLocation = window.location.origin + window.location.pathname;
              var safePageReferrer = '';
              try { var ref = new URL(document.referrer); safePageReferrer = ref.origin + ref.pathname; } catch (_) {}
              ${googleTagIds
                .map((id) => `gtag('config', ${JSON.stringify(id)}, { page_location: safePageLocation, page_referrer: safePageReferrer });`)
                .join("\n              ")}
            `}
          </Script>
        </>
      )}
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', ${JSON.stringify(metaPixelId)});
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}
