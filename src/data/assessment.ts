import type { AssessmentQuestion, DriverId } from "../types";
import { driverIds } from "../types";

export const assessmentQuestions: readonly AssessmentQuestion[] = [
  {
    id: "goal",
    prompt: "What result matters most to you right now?",
    choices: [
      { id: "energy", label: "Steadier energy through the day", scores: { "blood-sugar": 1 } },
      { id: "waist", label: "A smaller waist", scores: { "visceral-fat": 1 } },
      { id: "cravings", label: "Fewer cravings", scores: { hunger: 1 } },
      { id: "labs", label: "Better labs, with my clinician", scores: { "blood-sugar": 1 } },
      {
        id: "strength-sleep",
        label: "More strength and better sleep",
        scores: { muscle: 1, "sleep-stress": 1 },
      },
    ],
  },
  {
    id: "after-meals",
    prompt: "After a typical meal, what happens to your energy?",
    choices: [
      { id: "steady", label: "It stays fairly steady" },
      { id: "dip", label: "I dip and want something sweet", scores: { "blood-sugar": 2 } },
      { id: "crash", label: "I crash and need to lie down", scores: { "blood-sugar": 3 } },
    ],
  },
  {
    id: "cravings",
    prompt: "How often do you crave sugar or refined starch?",
    choices: [
      { id: "rarely", label: "Rarely" },
      { id: "weekly", label: "A few times a week", scores: { "blood-sugar": 1, hunger: 1 } },
      { id: "daily", label: "Most days", scores: { "blood-sugar": 2, hunger: 1 } },
    ],
  },
  {
    id: "waist",
    prompt: "Over the last year, what has happened around your waist?",
    choices: [
      { id: "same", label: "It has stayed about the same" },
      {
        id: "grown",
        label: "It has grown while the scale barely moved",
        scores: { "visceral-fat": 3 },
      },
      { id: "down", label: "It has gone down" },
    ],
  },
  {
    id: "evenings",
    prompt: "What do evenings look like after dinner?",
    choices: [
      { id: "quiet", label: "I rarely snack" },
      { id: "sometimes", label: "I snack a few nights a week", scores: { hunger: 1 } },
      {
        id: "most",
        label: "I snack most nights and still don't feel done",
        scores: { hunger: 3 },
      },
    ],
  },
  {
    id: "fullness",
    prompt: "After you eat, how does fullness show up?",
    choices: [
      { id: "lasts", label: "It arrives and lasts" },
      { id: "fades", label: "It fades within an hour", scores: { hunger: 2 } },
      { id: "hardly", label: "It hardly arrives", scores: { hunger: 3 } },
    ],
  },
  {
    id: "sleep-hours",
    prompt: "On a usual night, how long do you sleep?",
    choices: [
      { id: "seven", label: "7 hours or more" },
      { id: "six", label: "About 6 to 7 hours", scores: { "sleep-stress": 1 } },
      { id: "under", label: "Under 6 hours", scores: { "sleep-stress": 3 } },
    ],
  },
  {
    id: "waking",
    prompt: "How do you usually wake?",
    choices: [
      { id: "rested", label: "Rested" },
      { id: "fade", label: "Okay at first, then I fade", scores: { "sleep-stress": 1 } },
      { id: "tired", label: "Tired, even after a full night", scores: { "sleep-stress": 2 } },
    ],
  },
  {
    id: "sitting",
    prompt: "On a typical day, how much are you up and moving?",
    choices: [
      { id: "often", label: "Up and moving often" },
      { id: "some", label: "On my feet for some of the day", scores: { muscle: 1 } },
      { id: "sitting", label: "Sitting most of the day", scores: { muscle: 3 } },
    ],
  },
  {
    id: "strength",
    prompt: "What has happened to your strength in the last year?",
    choices: [
      { id: "holding", label: "It is holding or improving" },
      { id: "slipping", label: "It is slipping a little", scores: { muscle: 2 } },
      { id: "down", label: "It is noticeably down", scores: { muscle: 3 } },
    ],
  },
  {
    id: "life-stage",
    prompt:
      "Has a life stage, hormone change, thyroid issue, or medicine lined up with a weight change?",
    choices: [
      { id: "no", label: "No" },
      { id: "possibly", label: "Possibly", scores: { hormones: 1 } },
      { id: "yes", label: "Yes, the timing lined up", scores: { hormones: 3 } },
    ],
  },
  {
    id: "history",
    prompt: "What have you already tried?",
    choices: [
      { id: "eating-less", label: "Eating less" },
      { id: "named-diet", label: "A named diet" },
      { id: "exercise", label: "More exercise" },
      { id: "nothing", label: "Nothing consistent yet" },
    ],
  },
];

export function scoreDrivers(answers: Readonly<Record<string, string>>): DriverId[] {
  const totals = Object.fromEntries(driverIds.map((id) => [id, 0])) as Record<DriverId, number>;

  for (const question of assessmentQuestions) {
    const selected = answers[question.id];
    const choice = question.choices.find((item) => item.id === selected);
    if (!choice?.scores) continue;
    for (const id of driverIds) {
      const points = choice.scores[id];
      if (points) totals[id] += points;
    }
  }

  return driverIds
    .filter((id) => totals[id] > 0)
    .sort((left, right) => totals[right] - totals[left] || left.localeCompare(right))
    .slice(0, 3);
}

export function choiceLabel(questionId: string, choiceId: string): string {
  const question = assessmentQuestions.find((item) => item.id === questionId);
  return question?.choices.find((item) => item.id === choiceId)?.label ?? "";
}
