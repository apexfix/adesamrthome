"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const jobs = [
  ["lockin-v5-max-new-build-adelaide", "builder-pull-handle-before", "lockin-v5-max-front-view", "Lockin V5 Max", "Replacing the builder’s pull handle and deadbolt", "lockin-v5-max-new-build-installation-adelaide"],
  ["lockin-sv40-old-holes-adelaide", "old-lock-cut-outs-before", "lockin-sv40-close-up", "Lockin SV40", "Covering the holes left by the old lock", "lockin-sv40-over-old-lock-holes-adelaide"],
  ["eufy-lever-lock-adelaide", "old-lever-handle-before", "eufy-fingerprint-lever-lock-after", "Eufy fingerprint lever", "Fitting a lock the owner bought", "eufy-fingerprint-lever-lock-installation-adelaide"],
];

export function DoorStories() {
  const [index, setIndex] = useState(0);
  const [folder, before, after, model, door, slug] = jobs[index];
  return <figure className="job" aria-label="Adelaide installation photos">
    { [before, after].map((photo,i) => (
      <div key={photo}>
        <Image src={`/img/installations/${folder}/${photo}.webp`} alt={i ? `${model} fitted on the same door` : `Door before fitting the ${model}`} fill
          fetchPriority="high" loading="eager" sizes="(max-width: 760px) 45vw, (max-width: 1500px) 26vw, 390px" />
        <span>{i ? "After" : "Before"}</span>
      </div>
    ))}
    <figcaption>
      <Link href={`/blog/${slug}`} aria-live="polite">
        <strong>{model} <ArrowUpRight size={16} /></strong>
        <span>{door}</span>
      </Link>
      <div>
        <button type="button" aria-label="Previous installation" onClick={() => setIndex((index + jobs.length - 1) % jobs.length)}><ArrowLeft size={19}/></button>
        <button type="button" aria-label="Next installation" onClick={() => setIndex((index + 1) % jobs.length)}><ArrowRight size={19}/></button>
      </div>
    </figcaption>
  </figure>;
}
