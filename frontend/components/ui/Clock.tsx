"use client";

import { useEffect, useState } from "react";

export function Clock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("--:--:-- --");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const update = () => setTime(formatter.format(new Date()));

    update();
    const interval = window.setInterval(update, 1000);

    return () => window.clearInterval(interval);
  }, [timeZone]);

  return (
    <time
      suppressHydrationWarning
      className="font-heading text-small font-normal uppercase tabular-nums text-fg-2"
    >
      {time} IST
    </time>
  );
}
