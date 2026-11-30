export type ProjectVisualKind =
  | "conclave"
  | "tracepilot"
  | "fraud"
  | "civiclens"
  | "ipo"
  | "rolecall";

export interface ProjectVisualProps {
  active?: boolean;
  className?: string;
  decorative?: boolean;
  reducedMotion?: boolean;
}
