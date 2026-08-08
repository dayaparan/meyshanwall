import { describe, expect, it } from "vitest";
import { buildGoogleCalendarUrl, buildIcsEvent, sanitizeStudyEvent } from "./calendar";

const start = new Date("2026-08-10T16:00:00.000Z");

describe("study calendar integration", () => {
  it("creates a portable event with a 15-minute reminder", () => {
    const calendar = buildIcsEvent(
      {
        title: "Cardiac cycle review",
        start,
        durationMinutes: 25,
        description: "Recall valve events and pressure gradients.",
      },
      "test@meyshan.com",
    );

    expect(calendar).toContain("DTSTART:20260810T160000Z");
    expect(calendar).toContain("DTEND:20260810T162500Z");
    expect(calendar).toContain("TRIGGER:-PT15M");
    expect(calendar).toContain("UID:test@meyshan.com");
  });

  it("clamps unsafe durations and strips control characters", () => {
    const event = sanitizeStudyEvent({
      title: "\u0000Study",
      start,
      durationMinutes: 900,
      description: "Review\u0007 now",
    });

    expect(event.durationMinutes).toBe(180);
    expect(event.title).toBe("Study");
    expect(event.description).toBe("Review  now");
  });

  it("creates a Google Calendar template link", () => {
    const url = buildGoogleCalendarUrl({
      title: "Daily Pulse",
      start,
      durationMinutes: 20,
      description: "Cardiovascular recall",
    });

    expect(url).toContain("calendar.google.com/calendar/render");
    expect(url).toContain("20260810T160000Z%2F20260810T162000Z");
  });
});
