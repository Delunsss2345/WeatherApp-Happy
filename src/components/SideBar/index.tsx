import React, { useEffect, useState } from "react";

interface HourlyForecast {
  time: string;
  temp: number | string;
  note: string;
}

interface SideBarProps {
  temp?: number | string;
  summary?: string;
  wind?: string;
  humidity?: string;
  hourly?: HourlyForecast[];
  className?: string;
  children?: React.ReactNode;
}

function greetByHour(h: number): string {
  if (h < 12) return "Morning";
  if (h < 18) return "Afternoon";
  return "Evening";
}

function formatTime(date: Date): string {
  let h = date.getHours();
  const m = date.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
}

export default function Sidebar({
  temp,
  summary,
  wind,
  humidity,
  hourly = [],
  className = "",
  children,
}: SideBarProps) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={`h-full ${className}`}>
      {children}

      <div className="text-center sm:text-right">
        <h2 className=" text-3xl font-display">
          Good {greetByHour(now.getHours())}
        </h2>
        <div className="mt-1 text-xl sm:text-2xl font-medium">
          {formatTime(now)}
        </div>
      </div>

      {(temp || summary || wind || humidity) && (
        <div className="mt-6 text-center sm:text-right text-text-secondary">
          {temp && (
            <div className="text-3xl sm:text-2xl font-medium">
              <span>{temp}</span>°
              {summary && (
                <>
                  <span className="text-xs align-top text-text-muted"> • </span>
                  <span className="text-sm align-middle">{summary}</span>
                </>
              )}
            </div>
          )}
          {(wind || humidity) && (
            <div className="mt-2 text-xs text-text-muted">
              {wind && <span>Wind {wind}</span>}
              {wind && humidity && <span className="mx-1">•</span>}
              {humidity && <span>Humidity {humidity}</span>}
            </div>
          )}
        </div>
      )}

      {hourly.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm tracking-wide text-text-muted text-right">
            Hourly Forecast
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            {hourly.map((h, i) => (
              <li
                key={i}
                className="bg-surface rounded-xl border border-border p-3"
              >
                <div className="text-sm text-text-muted">{h.time}</div>
                <div className="mt-1 text-lg font-medium">{h.temp}°</div>
                <div className="text-xs text-text-muted">{h.note}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
