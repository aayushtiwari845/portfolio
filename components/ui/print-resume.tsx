"use client";

export function PrintResume() {
  return <button className="print-resume" type="button" onClick={() => window.print()}>Print résumé</button>;
}
