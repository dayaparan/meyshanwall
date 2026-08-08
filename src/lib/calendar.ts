export interface StudyCalendarEvent {
  title: string;
  start: Date;
  durationMinutes: number;
  description: string;
  location?: string;
}

const MAX_TITLE_LENGTH = 90;
const MAX_DESCRIPTION_LENGTH = 600;

function clampDuration(value: number): number {
  if (!Number.isFinite(value)) {
    return 25;
  }

  return Math.min(180, Math.max(5, Math.round(value)));
}

function cleanText(value: string, limit: number): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, limit);
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function sanitizeStudyEvent(event: StudyCalendarEvent): StudyCalendarEvent {
  const start = Number.isNaN(event.start.getTime()) ? new Date() : event.start;

  return {
    title: cleanText(event.title, MAX_TITLE_LENGTH) || "Meyshan Med study session",
    start,
    durationMinutes: clampDuration(event.durationMinutes),
    description: cleanText(event.description, MAX_DESCRIPTION_LENGTH),
    location: event.location ? cleanText(event.location, 120) : undefined,
  };
}

export function buildIcsEvent(
  input: StudyCalendarEvent,
  uid = "study-session@meyshan.com",
): string {
  const event = sanitizeStudyEvent(input);
  const end = new Date(event.start.getTime() + event.durationMinutes * 60_000);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Meyshan Med//Study Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${escapeIcsText(uid)}`,
    `DTSTAMP:${formatUtc(new Date())}`,
    `DTSTART:${formatUtc(event.start)}`,
    `DTEND:${formatUtc(end)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    ...(event.location ? [`LOCATION:${escapeIcsText(event.location)}`] : []),
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Your Meyshan Med study session begins in 15 minutes.",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];

  return lines.join("\r\n");
}

export function buildGoogleCalendarUrl(input: StudyCalendarEvent): string {
  const event = sanitizeStudyEvent(input);
  const end = new Date(event.start.getTime() + event.durationMinutes * 60_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${formatUtc(event.start)}/${formatUtc(end)}`,
    details: event.description,
  });

  if (event.location) {
    params.set("location", event.location);
  }

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
