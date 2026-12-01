import Image from "next/image";

const logos: Record<string, string> = {
  "barclays-technology-developer": "/logos/barclays.svg",
  "segmentriq-data-analytics": "/logos/segmentriq-small.svg",
};

export function CompanyMark({ company }: { readonly company: string }) {
  const src = logos[company];
  return src ? <span className="company-mark" aria-hidden="true">
    <Image src={src} alt="" width={40} height={40} />
  </span> : null;
}
