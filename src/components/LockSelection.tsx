import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Camera } from "lucide-react";
import { packages } from "@/lib/installedPackages";

const notes: Record<string, string> = {
  "ORVIBO S2": "Use a fingerprint, PIN or card. There’s a spare key too.",
  "ORVIBO C1": "A straight lever handle with a fingerprint reader.",
  "Lockin SV40": "Reads the veins in your finger. Push or pull to open.",
  "Lockin V5 Max": "Unlock with your face or palm. Includes a video doorbell.",
  "Lockin X9": "Unlock by fingerprint or use the app over Bluetooth.",
  "Lockin OLA Slim": "Set a temporary PIN for a visitor.",
  "Lockin S6 Max": "Two cameras let you see visitors on a video call.",
  "Kaadas K70 SE": "See who’s at the door on the 4.94-inch indoor screen.",
  "Lockin Veno Pro": "The doorbell records video to 32 GB of local storage.",
};

export function LockSelection({compare = false}: {compare?:boolean}) {
  const rows = compare ? packages : packages.filter(item => ["ORVIBO S2","Lockin SV40","Lockin V5 Max"].includes(item.name));
  return <section id={compare ? "packages" : "products"} className="studio-width studio-section">
    <h2 id="smart-locks">{compare ? "Compare models" : "How much does a lock cost fitted?"}</h2>
    <table className="model-list" aria-labelledby="smart-locks">
      <thead><tr><th scope="col">Model</th><th scope="col">Installed (AUD)</th></tr></thead>
      <tbody>{rows.map(item => {
        const model = item.slug.split("-").slice(0,2).join("-");
        const preview = item.brand === "ORVIBO" ? `/img/products/${model}/${model}-hero.png` : item.cover;
        return <tr key={item.slug}>
          <th scope="row">
            <Link className="model-link" href={`/products/${item.slug}`}>
              <Image src={preview} alt="" width={80} height={92} sizes="80px" />
              <span>{item.name}</span>
            </Link>
            <p>{notes[item.name] ?? item.features.join(", ")}</p>
          </th>
          <td><strong>${item.price}</strong>
            <Link aria-label={`Check fit for ${item.name}`} href={`/contact?service=supply-install&product=${encodeURIComponent(item.name)}#quote`}>Check fit <ArrowRight size={16}/></Link>
          </td>
        </tr>;
      })}</tbody>
    </table>
    <Link className="text-action" href={compare ? "/products" : "/smart-lock-supply-installation-adelaide"}>{compare ? "Full catalogue" : `See all ${packages.length} installed prices`} <ArrowRight size={18}/></Link>
  </section>;
}

export function DoorAction({text = "Check my door for free"}:{text?:string}) {
  return <Link href="#quote" className="door-action" data-primary-quote><Camera size={20} aria-hidden="true"/>{text}<ArrowRight size={18} aria-hidden="true"/></Link>;
}
