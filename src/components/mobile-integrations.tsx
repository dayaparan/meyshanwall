"use client";

import { useMemo, useState } from "react";
import {
  Apple,
  CalendarCheck2,
  CalendarPlus,
  CheckCircle2,
  ExternalLink,
  Share2,
  Smartphone,
} from "lucide-react";
import { buildGoogleCalendarUrl } from "@/lib/calendar";

function nextRoundedHour() {
  const date = new Date();
  date.setMinutes(0, 0, 0);
  date.setHours(date.getHours() + 1);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

export function MobileIntegrations() {
  const [start, setStart] = useState(nextRoundedHour);
  const [duration, setDuration] = useState(25);
  const [shared, setShared] = useState(false);

  const event = useMemo(
    () => ({
      title: "Meyshan Med · Daily Pulse",
      start: new Date(start),
      durationMinutes: duration,
      description: "Understand → recall → apply → close. Cardiovascular focus.",
      location: "meyshan.com",
    }),
    [duration, start],
  );

  const icsUrl = useMemo(() => {
    const params = new URLSearchParams({
      title: event.title,
      start: event.start.toISOString(),
      duration: String(event.durationMinutes),
      description: event.description,
    });
    return `/api/calendar?${params.toString()}`;
  }, [event]);

  const sharePlan = async () => {
    const shareData = {
      title: "Meyshan Med study pulse",
      text: `Cardiovascular Daily Pulse · ${duration} minutes. Join me for a focused study session.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShared(true);
        return;
      } catch {
        return;
      }
    }

    await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
    setShared(true);
  };

  const whatsAppUrl = `https://wa.me/?${new URLSearchParams({
    text: `Cardiovascular Daily Pulse · ${duration} minutes. Study with me on Meyshan Med: ${typeof window === "undefined" ? "https://meyshan.com" : window.location.href}`,
  }).toString()}`;

  return (
    <section className="panel mobile-sync-panel" aria-labelledby="mobile-sync-title">
      <div className="mobile-sync-copy">
        <span className="section-eyebrow">PHONE BRIDGE · NO APP LOCK-IN</span>
        <h2 id="mobile-sync-title">Turn intention into a real appointment.</h2>
        <p>
          Put tonight&apos;s pulse in the calendar already on your phone. The event includes a
          15-minute reminder and works with Apple, Google and other calendar apps.
        </p>
        <div className="sync-fields">
          <label><span>Starts</span><input type="datetime-local" value={start} onChange={(event) => setStart(event.target.value)} /></label>
          <label><span>Focus</span><select value={duration} onChange={(event) => setDuration(Number(event.target.value))}><option value={15}>15 min</option><option value={25}>25 min</option><option value={45}>45 min</option><option value={60}>60 min</option></select></label>
        </div>
      </div>

      <div className="sync-actions">
        <a href={buildGoogleCalendarUrl(event)} target="_blank" rel="noreferrer">
          <CalendarPlus size={19} /><span><strong>Google Calendar</strong><small>Add as a study event</small></span><ExternalLink size={14} />
        </a>
        <a href={icsUrl} download>
          <Apple size={19} /><span><strong>Apple / phone calendar</strong><small>Download universal .ics</small></span><CalendarCheck2 size={14} />
        </a>
        <button type="button" onClick={sharePlan}>
          {shared ? <CheckCircle2 size={19} /> : <Share2 size={19} />}<span><strong>{shared ? "Plan shared" : "Share study plan"}</strong><small>Use your phone&apos;s share sheet</small></span><Smartphone size={14} />
        </button>
        <a className="whatsapp-action" href={whatsAppUrl} target="_blank" rel="noreferrer">
          <span className="whatsapp-glyph">W</span><span><strong>Invite on WhatsApp</strong><small>No group data stored here</small></span><ExternalLink size={14} />
        </a>
      </div>
    </section>
  );
}
