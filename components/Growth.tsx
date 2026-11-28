"use client";

import { useEffect, useRef, useState } from "react";
import { T } from "./lang";

/* Total cumulé des inscrits par mois sur Objectif Canada (nov. 2023 → nov. 2026), déjà projeté dans le repère 1000×400. */
const LINE =
  "64.0,355.9 89.2,355.8 114.3,355.8 139.5,355.2 164.7,353.6 189.8,350.2 215.0,345.5 240.2,338.2 265.3,330.1 290.5,319.7 315.7,309.3 340.8,301.0 366.0,293.9 391.2,290.0 416.3,283.5 441.5,275.7 466.7,267.7 491.8,262.7 517.0,256.6 542.2,244.1 567.3,237.0 592.5,227.8 617.7,221.5 642.8,214.1 668.0,206.3 693.2,199.2 718.3,186.4 743.5,172.2 768.7,157.5 793.8,146.1 819.0,135.9 844.2,122.1 869.3,108.8 894.5,95.7 919.7,85.0 944.8,69.9 970.0,56.7";
const AREA = `M64.0,356.0 L${LINE.split(" ").join(" L")} L970.0,356.0 Z`;
const GRID = [
  { y: 356.0, l: "0 k" },
  { y: 245.3, l: "10 k" },
  { y: 134.7, l: "20 k" },
  { y: 24.0, l: "30 k" },
];
const YEARS = [
  { x: 114.3, l: "2024" },
  { x: 416.3, l: "2025" },
  { x: 718.3, l: "2026" },
];

export default function Growth() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"" | "armed" | "play">("");

  // Courbe tracée quand la section arrive à l'écran.
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          // Une image d'attente pour que l'état « armed » soit peint avant la transition.
          requestAnimationFrame(() => setPhase("play"));
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec" id="croissance">
      <h2 className="fr">Une croissance qui s’accélère chaque année</h2>
      <h2 className="en">Growth that speeds up every year</h2>
      <p className="intro fr">
        Objectif Canada, la plateforme que je développe depuis son lancement en novembre 2023 et que je garde en ligne. Chaque année, elle gagne plus de nouveaux utilisateurs que l’année précédente : partie de zéro, elle compte aujourd’hui plus de 27 000 utilisateurs.
      </p>
      <p className="intro en">
        Objectif Canada, the platform I have built since its launch in November 2023 and keep online. Every year it gains more new users than the year before: starting from zero, it now has more than 27,000 users.
      </p>
      <div className={`growth ${phase}`} ref={ref}>
        <div className="growth-chart">
          <svg className="growth-svg" viewBox="0 0 1000 400" role="img" aria-labelledby="g-t g-d">
            <title id="g-t">Croissance des utilisateurs d’Objectif Canada</title>
            <desc id="g-d">Total cumulé des inscrits par mois, de 8 en novembre 2023 à 27 044 en novembre 2026.</desc>
            <defs>
              <linearGradient id="g-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ffcc1f" stopOpacity=".28" />
                <stop offset="1" stopColor="#ffcc1f" stopOpacity="0" />
              </linearGradient>
            </defs>
            {GRID.map((g) => (
              <g key={g.l}>
                <line x1="64" x2="970" y1={g.y} y2={g.y} className="g-grid" />
                <text x="52" y={g.y + 4} className="g-ax" textAnchor="end">
                  {g.l}
                </text>
              </g>
            ))}
            {YEARS.map((y) => (
              <text key={y.l} x={y.x} y="386" className="g-ax" textAnchor="middle">
                {y.l}
              </text>
            ))}
            <path d={AREA} fill="url(#g-fill)" className="g-area" />
            <text x="74" y="330" className="g-lab">
              <tspan className="fr">Lancement · nov. 2023</tspan>
              <tspan className="en">Launch · Nov 2023</tspan>
            </text>
            <polyline points={LINE} className="g-line" pathLength={1} />
            <circle cx="391.2" cy="290.0" r="5" className="g-dot" />
            <text x="391.2" y="274.0" textAnchor="middle" className="g-val">5 966</text>
            <circle cx="693.2" cy="199.2" r="5" className="g-dot" />
            <text x="693.2" y="183.2" textAnchor="middle" className="g-val">14 172</text>
            <circle cx="970.0" cy="56.7" r="7" className="g-dot last" />
            <text x="956.0" y="40.7" textAnchor="end" className="g-val">27 044</text>
          </svg>
          <p className="g-src fr">Total cumulé des inscrits par mois. Données réelles de la base de production, novembre 2026.</p>
          <p className="g-src en">Cumulative sign-ups per month. Real data from the production database, November 2026.</p>
        </div>
        <div className="growth-years">
          <div className="gy">
            <span className="gy-y">2024</span>
            <b>+5 952</b>
            <T fr="nouveaux utilisateurs" en="new users" />
          </div>
          <div className="gy">
            <span className="gy-y">2025</span>
            <b>+8 206</b>
            <span className="gy-up">+38 %</span>
            <T fr="par rapport à 2024" en="vs. 2024" />
          </div>
          <div className="gy hot">
            <span className="gy-y">2026</span>
            <b>+12 872</b>
            <span className="gy-up">+57 %</span>
            <T fr="en onze mois seulement" en="in just eleven months" />
          </div>
          <div className="gy">
            <span className="gy-y">
              <T fr="3 ans" en="3 years" />
            </span>
            <b>0 → 27 044</b>
            <T fr="depuis le lancement, sur lequel je travaille depuis le premier jour" en="since launch, which I have worked on from day one" />
          </div>
        </div>
      </div>
    </section>
  );
}
