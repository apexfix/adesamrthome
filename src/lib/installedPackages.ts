import { localProducts } from "@/lib/localProducts";
import { getOptionalPrice } from "@/lib/productPricing";
import type { Product } from "@/types";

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
export const packages = featured.map(item => {
  const product: Product | undefined = localProducts.find(entry => entry.slug === item.slug);
  if (!product) throw new Error(`Missing package: ${item.slug}`);
  const amount = product.price_includes_installation === false ? product.installed_price : product.prices?.price;
  const price = getOptionalPrice(product, amount);
  const cover = product.images?.[0];
  const image = item.image ?? cover?.src;
  if (!price || !image) throw new Error(`Incomplete package: ${item.slug}`);
  return { ...item, cover: cover?.src ?? image, image, imageAlt: item.imageAlt ?? cover?.alt ?? item.name, price: Number(price) };
}).sort((a, b) => a.price - b.price);
