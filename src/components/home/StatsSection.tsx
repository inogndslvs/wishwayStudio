"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 1200, suffix: "+", label: "Proyek Selesai" },
  { value: 500, suffix: "+", label: "Klien Terlayani" },
  { value: 10, suffix: "", label: "Tahun Pengalaman" },
  { value: 50000, suffix: "+", label: "Produk Tercetak" },
];

const DURATION = 2000;

function StatItem({
  value,
  suffix,
  label,
  start,
}: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;

    let raf: number;
    let startTime: number | undefined;

    const tick = (now: number) => {
      if (startTime === undefined) startTime = now;
      const progress = Math.min((now - startTime) / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCurrent(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <div className="text-center">
      <div className="font-serif font-black text-white text-4xl sm:text-5xl md:text-6xl leading-none">
        {new Intl.NumberFormat("id-ID").format(current)}
        {suffix}
      </div>
      <p className="mt-3 md:mt-4 uppercase tracking-[2px] text-fuchsia-100 text-[10px] md:text-xs font-semibold">
        {label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-fuchsia-700 py-12 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 md:gap-x-8">
          {STATS.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              start={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
