import type { ActivityCandidate, PlannedActivity } from "./learning-model";

const clampSignal = (value: number) => Math.min(1, Math.max(0, value));

export function scoreActivity(candidate: ActivityCandidate): number {
  const score =
    clampSignal(candidate.dueUrgency) * 0.4 +
    clampSignal(candidate.syllabusUrgency) * 0.35 +
    clampSignal(candidate.weakness) * 0.15 +
    clampSignal(candidate.curriculumWeight) * 0.05 +
    clampSignal(candidate.interleavingValue) * 0.05;

  return Number(score.toFixed(4));
}

export function buildDailyPlan(
  candidates: readonly ActivityCandidate[],
  budgetMinutes: number,
): PlannedActivity[] {
  if (!Number.isFinite(budgetMinutes) || budgetMinutes <= 0) {
    return [];
  }

  const ranked = candidates
    .map((candidate) => ({
      ...candidate,
      priorityScore: scoreActivity(candidate),
    }))
    .sort(
      (left, right) =>
        right.priorityScore - left.priorityScore ||
        left.durationMinutes - right.durationMinutes ||
        left.id.localeCompare(right.id),
    );

  const selected: PlannedActivity[] = [];
  let remainingMinutes = Math.floor(budgetMinutes);

  for (const activity of ranked) {
    if (activity.durationMinutes <= remainingMinutes) {
      selected.push(activity);
      remainingMinutes -= activity.durationMinutes;
    }
  }

  return selected;
}
