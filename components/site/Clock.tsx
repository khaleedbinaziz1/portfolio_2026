'use client';

import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Dhaka',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

/** Live local time in Chattogram (GMT+6) with a blinking colon. */
export default function Clock({ suffix = true }: { suffix?: boolean }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  const [h, m] = (time ?? '--:--').split(':');

  return (
    <span className="k-clock" suppressHydrationWarning>
      {h}
      <span className="k-clock__colon">:</span>
      {m}
      {suffix && <span className="k-clock__tz"> GMT+6</span>}
    </span>
  );
}
