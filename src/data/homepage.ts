import type { Driver, FaqItem, OfferStep, ProgramPhase, Story } from "../types";

export const hero = {
  eyebrow: "Physician-led metabolic health",
  titleLead: "Feel lighter,",
  titleRest: "Live fuller.",
  body: "Reclaim finds what is really holding your weight in place, from blood sugar to sleep and stress, then helps you change it with a doctor, a small group and lessons that fit real life.",
  primaryCta: "Take the free 2-min assessment",
  secondaryCta: "See how it works",
  trust: [
    { icon: "star" as const, label: "Dual board-certified MD" },
    { icon: "shield-check" as const, label: "Physician-reviewed" },
    { icon: "lock" as const, label: "Private & secure" },
  ],
};

export const offerSteps: readonly OfferStep[] = [
  {
    number: "1",
    title: "Free assessment",
    body: "See your metabolic drivers in 2 minutes",
  },
  {
    number: "2",
    title: "12-week mentorship",
    body: "Weekly group coaching, 12 per cohort",
  },
  {
    number: "3",
    title: "Courses & consultations",
    body: "Learn at your pace, book a doctor when needed",
  },
];

export const driversIntro = {
  eyebrow: "Why the scale gets stuck",
  titleLead: "It's not your willpower. It's your",
  titleRest: "metabolism.",
  body: "Weight is the end result of several systems working together. When one is out of balance, eating less rarely works for long. These are the six drivers that matter most.",
  noteTitle: "Good to know",
  noteBody:
    "Most people have two or three drivers at once. That is why one-size diets stop working.",
};

export const drivers: readonly Driver[] = [
  {
    id: "blood-sugar",
    title: "Blood sugar & insulin",
    body: "When insulin stays high after meals, your body stores energy as fat and finds it hard to let go.",
    signs: "Energy dips after eating · sugar cravings",
    icon: "scale",
  },
  {
    id: "visceral-fat",
    title: "Belly & visceral fat",
    body: "Fat around the middle is active tissue. It sends signals that keep blood sugar and hunger high.",
    signs: "Waist growing while weight holds steady",
    icon: "overweight",
  },
  {
    id: "hunger",
    title: "Hunger & cravings",
    body: "Hormones like ghrelin and leptin decide how full you feel. Late meals and stress push them off track.",
    signs: "Evening snacking · never feeling full",
    icon: "Hot-meal",
  },
  {
    id: "sleep-stress",
    title: "Sleep & stress",
    body: "Short sleep and high cortisol raise appetite and make the body hold on to fat.",
    signs: "Under 7 hours sleep · waking tired",
    icon: "Thermometer",
  },
  {
    id: "muscle",
    title: "Muscle & movement",
    body: "Muscle burns energy all day. Less of it means a slower metabolism, especially after 40.",
    signs: "Sitting most of the day · losing strength",
    icon: "body",
  },
  {
    id: "hormones",
    title: "Life stage & hormones",
    body: "Menopause, thyroid changes and some medicines change how your body uses energy.",
    signs: "Weight changed with a life event",
    icon: "Heart-rate",
  },
];

export const assessmentBanner = {
  title: "Which drivers are yours?",
  body: "Answer 12 short questions about your goals, eating, sleep and history. You get a free Metabolic-Weight Profile that shows your drivers, in plain language.",
  cta: "Take the free assessment",
};

export const mentorship = {
  eyebrow: "The 12-week metabolic reset",
  title: "A coaching, not a diet.",
  body: "Twelve weeks with Dr. Dieter and a small group working on the same thing. You learn why your body does what it does, then change it one habit at a time.",
  points: [
    "Live group coaching with Dr. Dieter every week",
    "Cohorts capped at 12, so coaching stays useful",
    "The Complete Metabolic Course included: 55 lessons",
    "A weekly experiment, reflection prompts and check-ins",
    "Full-color Participant Workbook and a 90-day Reclaim Roadmap",
  ],
  cta: "Explore the mentorship",
  price: "$1,497 or 3 × $549",
  cohortLabel: "Next cohort",
  cohortDate: "Starts Mon, 11 January",
  cohortMeta: "Weekly live coaching · 8 of 12 places taken",
};

export const phases: readonly ProgramPhase[] = [
  {
    weeks: "Weeks 0–4",
    title: "Understand",
    body: "Onboarding, then the Metabolic Wheel, Bank, Engine and your gut garden.",
  },
  {
    weeks: "Weeks 5–8",
    title: "Reset",
    body: "Meal timing, roadblocks, building better food, and sleep & stress.",
  },
  {
    weeks: "Weeks 9–12",
    title: "Sustain",
    body: "Put EASING together, break through stalls, and leave with your Reclaim Roadmap.",
  },
];

export const storiesIntro = {
  eyebrow: "Member stories",
  title: "Real people. Real lives.",
  disclaimer: "Individual experiences vary. No result is promised.",
};

export const stories: readonly Story[] = [
  {
    id: "kim",
    quote: "My blood pressure was normal and my A1c went from 7.4 to 5.9.",
    name: "Kim",
    place: "Nashville, Michigan",
    role: "Program participant",
    image: "kim",
  },
  {
    id: "monica",
    quote: "Lost 35lbs, belly fat gone, reversed prediabetes and PCOS.",
    name: "Monica",
    role: "Program participant",
    image: "monica",
  },
  {
    id: "markus",
    quote:
      "Diagnosed with diabetes at 18. Now down over 100 pounds and off both insulin and metformin.",
    name: "Markus",
    role: "Program participant",
    image: "markus",
  },
];

export const faqIntro = {
  titleLead: "Questions?",
  titleRest: "We've got answers.",
  body: "Still unsure? Book a 30-minute Fit Consultation. The $149 is credited if you enroll within 7 days.",
  cta: "Book a Fit Consultation",
};

export const faqs: readonly FaqItem[] = [
  {
    question: "Is this a diagnosis?",
    answer:
      "No. The assessment is an educational metabolic-weight profile, not a medical evaluation. Any diagnosis comes from a clinician who has examined you and reviewed your labs.",
    open: true,
  },
  {
    question: "Will this replace my medication?",
    answer:
      "No. Do not stop, start, or change a medicine because of this program. The assessment, courses, and mentorship are education and coaching. Medication decisions stay with the clinician who prescribes for you.",
  },
  {
    question: "Do I have to buy nutraceuticals?",
    answer:
      "No. Nothing in the assessment, courses, or mentorship requires you to buy a supplement, shake, or meal plan. If a clinician suggests a product after examining you, that is a separate decision.",
  },
  {
    question: "Does insurance cover this?",
    answer:
      "The free assessment, self-paced courses, and 12-week mentorship are self-pay. A Fit Consultation is $149 and is credited if you enroll within 7 days. Coverage depends on your plan and the clinician you see, and that is said clearly before you book.",
  },
];

export const closing = {
  titleLead: "Start with what your body is",
  titleRest: "telling you.",
  primaryCta: "Take the free assessment",
  secondaryCta: "See the 12-week program",
};

export const footerBlurb =
  "Physician-led metabolic health: a free assessment, self-paced courses and a 12-week mentorship.";
