import { describe, expect, it } from "vitest";
import { activityCandidates } from "./seed-data";
import { buildDailyPlan, scoreActivity } from "./planner";

describe("daily planner", () => {
  it("never exceeds the learner's available minutes", () => {
    const plan = buildDailyPlan(activityCandidates, 20);
    const duration = plan.reduce(
      (total, activity) => total + activity.durationMinutes,
      0,
    );

    expect(duration).toBeLessThanOrEqual(20);
    expect(plan.length).toBeGreaterThan(0);
  });

  it("returns no work for an invalid budget", () => {
    expect(buildDailyPlan(activityCandidates, 0)).toEqual([]);
    expect(buildDailyPlan(activityCandidates, Number.NaN)).toEqual([]);
  });

  it("prioritises urgent due recall over a low-urgency activity", () => {
    const dueRecall = activityCandidates.find(
      (activity) => activity.id === "due-cards",
    );
    const interleave = activityCandidates.find(
      (activity) => activity.id === "respiratory-interleave",
    );

    expect(dueRecall).toBeDefined();
    expect(interleave).toBeDefined();
    expect(scoreActivity(dueRecall!)).toBeGreaterThan(scoreActivity(interleave!));
  });

  it("does not mutate the candidate collection", () => {
    const originalOrder = activityCandidates.map((activity) => activity.id);
    buildDailyPlan(activityCandidates, 25);

    expect(activityCandidates.map((activity) => activity.id)).toEqual(
      originalOrder,
    );
  });
});
