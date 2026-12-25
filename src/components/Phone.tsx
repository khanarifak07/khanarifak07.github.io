"use client";

import { useEffect, useState } from "react";

/** A phone frame with a live clock in its status bar. Put the "screen" inside it. */
export function Phone({ children }: { children: React.ReactNode }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false }));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>{time}</span>
          <span className="phone-island" />
          <svg viewBox="0 0 40 12" width="40" height="12">
            <path d="M1 11V8M5 11V6M9 11V4M13 11V1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <rect x="21" y="1.5" width="16" height="9" rx="2.5" fill="none" stroke="currentColor" />
            <rect x="23" y="3.5" width="10" height="5" rx="1" fill="currentColor" />
          </svg>
        </div>
        {children}
      </div>
    </div>
  );
}
