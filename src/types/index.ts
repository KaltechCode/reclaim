export const iconNames = [
  "arrow-right",
  "brain",
  "chart-column",
  "check",
  "chevron-down",
  "clipboard-list",
  "heart-pulse",
  "lock",
  "menu",
  "message-circle",
  "person-standing",
  "scale",
  "shield",
  "shield-check",
  "soup",
  "star",
  "stethoscope",
  "thermometer",
  "user-round",
  "users",
  "users-round",
  "x",
] as const;

export type IconName = (typeof iconNames)[number];

export const driverIconNames = ["scale", "overweight", "Hot-meal", "Thermometer", "body", "Heart-rate"] as const;

export type DriverIconName = (typeof driverIconNames)[number];

export const driverIds = [
  "blood-sugar",
  "visceral-fat",
  "hunger",
  "sleep-stress",
  "muscle",
  "hormones",
] as const;

export type DriverId = (typeof driverIds)[number];

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: readonly NavItem[];
}

export interface Driver {
  id: DriverId;
  title: string;
  body: string;
  signs: string;
  icon: DriverIconName;
}

export interface ProgramPoint {
  text: string;
}

export interface ProgramPhase {
  weeks: string;
  title: string;
  body: string;
}

export interface Story {
  id: string;
  quote: string;
  name: string;
  place?: string;
  role: string;
  image: "kim" | "monica" | "markus";
}

export interface FaqItem {
  question: string;
  answer: string;
  open?: boolean;
}

export interface OfferStep {
  number: string;
  title: string;
  body: string;
}

export interface AssessmentChoice {
  id: string;
  label: string;
  scores?: Partial<Record<DriverId, number>>;
}

export interface AssessmentQuestion {
  id: string;
  prompt: string;
  choices: readonly AssessmentChoice[];
}
