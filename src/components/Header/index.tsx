import { useEffect, useState } from "react";

interface HeaderProps {
  location?: string;
  showTime?: boolean;
  showDate?: boolean;
  className?: string;
}

function formatTime(date: Date): string {
  let h = date.getHours();
  const m = date.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
}

function formatDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export default function Header({
  location = "Unknown Location",
  showTime = true,
  showDate = true,
  className = "",
}: HeaderProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className={`flex items-center justify-between ${className}`}>
      <div className="text-sm sm:text-base text-text-secondary">
        <span className="font-medium text-text">{location}</span>
      </div>
      {(showDate || showTime) && (
        <div className="text-sm sm:text-base text-text-secondary">
          {showDate && <span>{formatDate(now)}</span>}
          {showDate && showTime && <span> • </span>}
          {showTime && <span>{formatTime(now)}</span>}
        </div>
      )}
    </header>
  );
}
