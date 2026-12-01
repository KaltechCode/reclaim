import type { IconName } from "../types";

export interface AboutBelief {
  title: string;
  body: string;
  icon: IconName;
}

export interface AboutChannel {
  initials: string;
  name: string;
  detail: string;
  href?: string;
  circleClass: string;
}

export interface AboutPrinciple {
  title: string;
  body: string;
  icon: IconName;
}

export const aboutHero = {
  eyebrow: "About Reclaim",
  title: "We help people understand their bodies, not fight them.",
  body: "Reclaim started with a simple idea: most people struggling with weight are not lazy or weak. Their metabolism is sending signals no one has explained to them.",
  primaryCta: "Take the free assessment",
  secondaryCta: "Meet Dr. Dieter",
  portrait: "/images/about/doctor.png",
  portraitAlt: "Dr. Dieter Wefuan, founder of Reclaim.",
  group: "/images/about-group.jpg",
  groupAlt: "Three adults laughing together outdoors.",
  name: "Dr. Dieter Wefuan, MD",
  role: "Founder · Dual board-certified",
} as const;

export const aboutBeliefs = {
  eyebrow: "What we believe",
  title: "Three things guide everything we do.",
  items: [
    {
      title: "Explain before we prescribe",
      body: "You should understand your body. Every plan starts with why, in plain language.",
      icon: "brain",
    },
    {
      title: "People, not numbers",
      body: "Your life, family and culture shape what will work. We build around them.",
      icon: "users",
    },
    {
      title: "Small steps that last",
      body: "One habit at a time, checked every week, beats a big change that fades.",
      icon: "chart-column",
    },
  ] satisfies readonly AboutBelief[],
} as const;

export const aboutStory = {
  eyebrow: "Our story",
  title: "Built in the clinic, for real life.",
  image: "/images/about-story.jpg",
  imageAlt: "An older couple preparing vegetables together in a bright kitchen.",
  paragraphs: [
    "For years Dr. Dieter saw the same pattern: patients who had tried every diet, blamed themselves, and still could not shift the weight. Their tests often showed the reason. No one had shown them.",
    "So we built Reclaim: a free assessment to find your drivers, short courses to explain them, and a 12-week coaching where a doctor and a small group help you change them.",
    "Today our members range from their 30s to their 70s. Most have one thing in common: they finally feel in charge of their health again.",
  ],
} as const;

export const aboutPhysician = {
  eyebrow: "Meet your physician",
  name: "Dr. Dieter Wefuan, MD",
  image: "/images/about-portrait.jpg",
  imageAlt: "Dr. Dieter Wefuan in navy scrubs.",
  body: "Dr. Dieter leads every Reclaim program. He teaches the weekly coaching classes, reviews every assessment and report, and signs off every personal plan.",
  points: [
    "Lead Physician, Metabolic Health",
    "Teaches every live coaching class",
    "Reviews and approves every member report",
  ],
} as const;

export const aboutChannels = {
  eyebrow: "YOUR CARE TEAM",
  title: "The people behind your program.",
  body: "You will meet them in classes, in the cohort chat and when you message us..",
  items: [
    {
      initials: "AN",
      name: "Adaeze N.",
      detail: "Nurse coach",
      href: "https://www.youtube.com/@ReclaimYourHealth-y8m",
      circleClass: "bg-channel-yt",
    },
    {
      initials: "JL",
      name: "James L.",
      detail: "Registered dietitian",
      href: "https://www.tiktok.com/@dr.dieter",
      circleClass: "bg-channel-tt",
    },
    {
      initials: "SK",
      name: "Sofia K.",
      detail: "Movement coach",
      href: "https://www.instagram.com/reclaimyourhealthsolutions/",
      circleClass: "bg-channel-ig",
    },
    {
      initials: "MY",
      name: "Maya T.",
      detail: "Member care",
      circleClass: "bg-channel-fb",
    },
  ] satisfies readonly AboutChannel[],
} as const;

export const aboutPractice = {
  eyebrow: "How we work",
  title: "Safe, private and led by a doctor.",
  items: [
    {
      title: "Physician-led",
      body: "Dr. Dieter leads every group coaching session.",
      icon: "stethoscope",
    },
    {
      title: "Evidence-based",
      body: "Evidence graded honestly, including where it does not hold up.",
      icon: "clipboard-list",
    },
    {
      title: "Education, not diagnosis",
      body: "Coaching that works alongside your own doctor, never instead of them.",
      icon: "shield",
    },
    {
      title: "Small groups",
      body: "Cohorts capped at 12, so coaching stays useful.",
      icon: "users-round",
    },
  ] satisfies readonly AboutPrinciple[],
} as const;

export const aboutClose = {
  title: "Ready to understand your body?",
  primaryCta: "Take the free assessment",
  secondaryCta: "Contact us",
} as const;
