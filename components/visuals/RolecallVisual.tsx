"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectVisualProps } from "./types";
import styles from "./visuals.module.css";

const screens = [
  { id: "overview", label: "Overview", alt: "Rolecall’s landing page with its job index and latest openings." },
  { id: "scorecard", label: "Scorecard", alt: "Rolecall ranks openings beside the applicant’s profile, with a score and matching skills for each role." },
  { id: "search", label: "Search", alt: "Ranked results for a Bengaluru internship search in Rolecall." },
];

export function RolecallVisual({ decorative = true, className }: ProjectVisualProps) {
  const [selected, select] = useState(0);
  const screen = screens[selected];
  return <div className={[styles.productPreview, className].filter(Boolean).join(" ")}>
    <div className={styles.productBar}>
      <span className={styles.productName}>Rolecall</span>
      {!decorative && <div role="group" aria-label="Rolecall product views" className={styles.productTabs}>
        {screens.map((item, index) => <button type="button" key={item.id} aria-pressed={index === selected}
          onClick={() => select(index)}>{item.label}</button>)}
      </div>}
    </div>
    <Image src={`/project-artifacts/rolecall-${screen.id}.webp`} width={1440} height={810}
      sizes="(max-width: 760px) 95vw, 660px" alt={decorative ? "" : screen.alt} />
  </div>;
}
