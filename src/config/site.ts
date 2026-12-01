import type { FooterColumn, NavItem } from "../types";

export const site = {
  name: "Reclaim Your Health",
  shortName: "Reclaim",
  url: "https://www.reclaimyourhealth.com",
  description:
    "Reclaim finds what is really holding your weight in place, from blood sugar to sleep and stress, then helps you change it with a doctor, a small group and lessons that fit real life.",
  locale: "en_US",
} as const;

/**
 * Integration boundary. These services are not connected in this build.
 * Pages validate input locally and stop before any network submission.
 */
export const services = {
  authentication: null,
  contactInbox: null,
  scheduling: null,
} as const;

export const primaryNav: readonly NavItem[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/#faq" },
];

export const footerColumns: readonly FooterColumn[] = [
  {
    title: "Program",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Mentorship", href: "/mentorship" },
      { label: "Courses", href: "/courses" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our physician", href: "/physician" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Medical disclaimer", href: "/medical-disclaimer" },
    ],
  },
];

export const assessmentPath = "/assessment";
export const mentorshipPath = "/mentorship";
export const consultationPath = "/consultation";
export const howItWorksPath = "/how-it-works";
