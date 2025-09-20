import { DropletsIcon, Thermometer, Wind } from "lucide-react";
import React from "react";

interface DailyForecast {
  day: string;
  temp: number | string;
  note: string;
}

interface ContentProps {
  temp?: number | string;
  feelsLike?: number | string;
  summary?: string;
  wind?: string;
  humidity?: string;
  daily?: DailyForecast[];
  className?: string;
  children?: React.ReactNode;
}

export default function Content({
  temp,
  feelsLike,
  summary,
  wind,
  humidity,
  daily = [],
  className = "",
  children,
}: ContentProps) {
  return (
    <div className={`${className}`}>
      {children}

      <div className="flex justify-center gap-12">
        {temp && (
          <div className="mt-8 sm:mt-10 text-center ">
            <div className="font-display text-7xl sm:text-8xl md:text-[140px] leading-none text-gray-700">
              <span>{temp}</span>
              <span className="align-top text-4xl sm:text-5xl">°</span>
            </div>
            {summary && (
              <p className="mt-4 text-xl sm:text-2xl text-text-secondary">
                {summary}
              </p>
            )}
          </div>
        )}

        {(wind || humidity || feelsLike) && (
          <div className="mt-8 flex flex-col items-start gap-2 justify-center gap-x-8 gap-y-3 text-text-muted text-sm">
            {wind && (
              <div className="flex items-center gap-2">
                <span aria-hidden="true">
                  <Wind />
                </span>
                <span>{wind}</span>
              </div>
            )}
            {humidity && (
              <div className="flex items-center gap-2">
                <span aria-hidden="true">
                  <DropletsIcon />
                </span>
                <span>{humidity}</span>
              </div>
            )}
            {feelsLike && (
              <div className="flex items-center gap-2">
                <span aria-hidden="true">
                  <Thermometer />
                </span>
                <span>Feels like {feelsLike}°</span>
              </div>
            )}
          </div>
        )}
      </div>

      {daily.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center gap-2 text-sm text-text-muted mb-4">
            <span className="px-3 py-1 rounded-pill border border-border bg-surface-muted text-text">
              Today
            </span>
            <span className="hidden sm:inline">Dự báo {daily.length} ngày</span>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {daily.map((d, i) => (
              <li
                key={i}
                className="rounded-xl border border-border p-3 text-center bg-surface"
              >
                <div className="text-sm text-text-muted">{d.day}</div>
                <div className="mt-1 font-medium">{d.temp}°</div>
                <div className="text-xs text-text-muted">{d.note}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
