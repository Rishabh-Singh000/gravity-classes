"use client";

import { useState, useEffect, useRef } from "react";

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
}

export default function CountUp({ end, duration = 2000, suffix = "" }: CountUpProps) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const step = end / (duration / 16);
    let current = 0;
    const update = () => {
      current += step;
      if (current < end) {
        setCount(Math.floor(current));
        requestAnimationFrame(update);
      } else {
        setCount(end);
      }
    };
    requestAnimationFrame(update);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}
