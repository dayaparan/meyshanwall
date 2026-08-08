import { buildIcsEvent } from "@/lib/calendar";

function nextStudyStart(): Date {
  const date = new Date();
  date.setMinutes(0, 0, 0);
  date.setHours(date.getHours() + 1);
  return date;
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") ?? "Meyshan Med Daily Pulse";
  const description =
    url.searchParams.get("description") ??
    "Complete the Daily Pulse: understand, recall, apply and close.";
  const duration = Number(url.searchParams.get("duration") ?? "25");
  const requestedStart = url.searchParams.get("start");
  const start = requestedStart ? new Date(requestedStart) : nextStudyStart();
  const uid = `${crypto.randomUUID()}@meyshan.com`;
  const calendar = buildIcsEvent(
    { title, start, durationMinutes: duration, description },
    uid,
  );

  return new Response(calendar, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Disposition": 'attachment; filename="meyshan-med-study.ics"',
      "Content-Type": "text/calendar; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
