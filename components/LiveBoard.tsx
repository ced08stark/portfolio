"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./hooks";
import { T, useLang } from "./lang";

type Hub = { x: number; y: number; fr: string; en: string; c: string; big?: boolean };

const HUBS: Hub[] = [
  { x: 0.17, y: 0.26, fr: "Objectif Canada", en: "Objectif Canada", c: "#ffcc1f" },
  { x: 0.15, y: 0.7, fr: "Agents IA", en: "AI agents", c: "#ff7a59" },
  { x: 0.38, y: 0.58, fr: "Mobile money", en: "Mobile money", c: "#52d6a0" },
  { x: 0.74, y: 0.58, fr: "Porte-monnaie k-tika", en: "k-tika wallet", c: "#f2f5fa", big: true },
  { x: 0.58, y: 0.17, fr: "Dice Game", en: "Dice Game", c: "#8fb7ff" },
  { x: 0.88, y: 0.17, fr: "Khonamis", en: "Khonamis", c: "#8fb7ff" },
];

/* Liens entre systèmes : IA et paiements pour Objectif Canada ; un seul porte-monnaie pour tous les jeux k-tika. */
const LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [2, 3],
  [3, 4],
  [3, 5],
];
/* Répartition des utilisateurs simulés autour des applications. */
const HOMES = [0, 0, 0, 4, 4, 5, 5];

const EVENTS: [string, string, string][] = [
  ["#52d6a0", "Paiement mobile money accepté", "Mobile money payment accepted"],
  ["#ff7a59", "Correction IA livrée, en attente de relecture", "AI grading delivered, awaiting review"],
  ["#8fb7ff", "Un joueur rejoint une salle de Dice Game", "A player joined a Dice Game room"],
  ["#ffcc1f", "Nouvelle inscription sur Objectif Canada", "New sign-up on Objectif Canada"],
  ["#52d6a0", "Webhook reçu, abonnement activé une seule fois", "Webhook received, subscription activated once"],
  ["#8fb7ff", "Un joueur lance les dés", "A player rolls the dice"],
  ["#ffcc1f", "Série téléchargée pour le mode hors ligne", "Series downloaded for offline mode"],
  ["#ff7a59", "Transcription orale terminée", "Speech transcription finished"],
  ["#f2f5fa", "Dépôt mobile money crédité au porte-monnaie k-tika", "Mobile money deposit credited to the k-tika wallet"],
  ["#8fb7ff", "Gain Khonamis versé au porte-monnaie, utilisable sur Dice Game", "Khonamis winnings paid to the wallet, spendable on Dice Game"],
];

type FeedRow = { id: number; ev: [string, string, string]; time: string };

export default function LiveBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const langRef = useRef(lang);
  const [feed, setFeed] = useState<FeedRow[]>([]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  /* Réseau animé */
  useEffect(() => {
    const cv = canvasRef.current!;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const css = getComputedStyle(document.documentElement);
    const bodyFont = getComputedStyle(document.body).fontFamily;
    const displayFont = css.getPropertyValue("--display") || "sans-serif";
    const monoFont = css.getPropertyValue("--mono") || "monospace";
    let W = 0;
    let H = 0;
    const size = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);

    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    const users = Array.from({ length: 40 }, (_, i) => {
      const h = HOMES[i % HOMES.length];
      const hb = HUBS[h];
      return {
        x: clamp(hb.x + (Math.random() - 0.5) * 0.34, 0.03, 0.97),
        y: clamp(hb.y + (Math.random() - 0.5) * 0.5, 0.05, 0.95),
        vx: (Math.random() - 0.5) * 0.0005,
        vy: (Math.random() - 0.5) * 0.0005,
        h,
      };
    });
    type User = (typeof users)[number];
    type Packet = { u: User; h: Hub; t: number; back: boolean };
    type Flow = { a: Hub; b: Hub; t: number; rev: boolean };
    let packets: Packet[] = [];
    let flows: Flow[] = [];
    let running = true;
    let lastSpawn = 0;
    let raf = 0;

    const draw = (ts: number) => {
      ctx.clearRect(0, 0, W, H);

      // Zone k-tika
      const zx = 0.5 * W, zy = 0.03 * H, zw = 0.48 * W, zh = 0.86 * H;
      ctx.strokeStyle = "rgba(143,183,255,0.28)";
      ctx.setLineDash([4, 5]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(zx, zy, zw, zh, 14);
      else ctx.rect(zx, zy, zw, zh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = `500 11px ${monoFont}`;
      ctx.fillStyle = "rgba(143,183,255,0.75)";
      ctx.textAlign = "right";
      ctx.fillText("k-tika.com", zx + zw - 10, zy + zh - 10);

      // Liens entre systèmes
      for (const [ai, bi] of LINKS) {
        const a = HUBS[ai], b = HUBS[bi];
        ctx.strokeStyle = "rgba(242,245,250,0.22)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(a.x * W, a.y * H);
        ctx.lineTo(b.x * W, b.y * H);
        ctx.stroke();
      }

      // Utilisateurs
      for (const u of users) {
        if (!reduce) {
          u.x += u.vx;
          u.y += u.vy;
          if (u.x < 0.03 || u.x > 0.97) u.vx *= -1;
          if (u.y < 0.05 || u.y > 0.95) u.vy *= -1;
        }
        const hb = HUBS[u.h];
        ctx.strokeStyle = "rgba(159,176,204,0.10)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(u.x * W, u.y * H);
        ctx.lineTo(hb.x * W, hb.y * H);
        ctx.stroke();
        ctx.fillStyle = "rgba(242,245,250,0.55)";
        ctx.beginPath();
        ctx.arc(u.x * W, u.y * H, 2.2, 0, 6.3);
        ctx.fill();
      }

      if (!reduce && ts - lastSpawn > 150) {
        const u = users[Math.floor(Math.random() * users.length)];
        packets.push({ u, h: HUBS[u.h], t: 0, back: Math.random() < 0.4 });
        if (Math.random() < 0.55) {
          const [ai, bi] = LINKS[Math.floor(Math.random() * LINKS.length)];
          flows.push({ a: HUBS[ai], b: HUBS[bi], t: 0, rev: Math.random() < 0.5 });
        }
        lastSpawn = ts;
      }

      packets = packets.filter((p) => {
        p.t += 0.018;
        const a = p.back ? p.t : 1 - p.t;
        ctx.fillStyle = p.h.c;
        ctx.beginPath();
        ctx.arc((p.h.x + (p.u.x - p.h.x) * a) * W, (p.h.y + (p.u.y - p.h.y) * a) * H, 2.6, 0, 6.3);
        ctx.fill();
        return p.t < 1;
      });

      // Échanges entre systèmes (paiements, corrections, solde partagé)
      flows = flows.filter((f) => {
        f.t += 0.014;
        const s = f.rev ? 1 - f.t : f.t;
        ctx.fillStyle = "#ffcc1f";
        ctx.beginPath();
        ctx.arc((f.a.x + (f.b.x - f.a.x) * s) * W, (f.a.y + (f.b.y - f.a.y) * s) * H, 3.4, 0, 6.3);
        ctx.fill();
        return f.t < 1;
      });

      HUBS.forEach((h, k) => {
        const pulse = reduce ? 0 : (Math.sin(ts / 600 + k) + 1) * 4;
        const r = h.big ? 12 : 9;
        ctx.fillStyle = h.c + "22";
        ctx.beginPath();
        ctx.arc(h.x * W, h.y * H, r + 9 + pulse, 0, 6.3);
        ctx.fill();
        ctx.fillStyle = h.c;
        ctx.beginPath();
        ctx.arc(h.x * W, h.y * H, r, 0, 6.3);
        ctx.fill();
        if (h.big) {
          ctx.fillStyle = "#0e1a33";
          ctx.font = `800 11px ${displayFont}`;
          ctx.textAlign = "center";
          ctx.fillText("$", h.x * W, h.y * H + 4);
        }
        ctx.font = `600 12px ${bodyFont}`;
        ctx.fillStyle = "#f2f5fa";
        ctx.textAlign = "center";
        ctx.fillText(langRef.current === "en" ? h.en : h.fr, h.x * W, h.y * H + r + 22);
      });

      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && boardRef.current) {
      io = new IntersectionObserver((entries) => {
        const visible = entries[0].isIntersecting;
        if (visible && !running) {
          running = true;
          raf = requestAnimationFrame(draw);
        } else if (!visible) running = false;
      });
      io.observe(boardRef.current);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      io?.disconnect();
    };
  }, [reduce]);

  /* Fil d'événements (côté client uniquement : il dépend de l'heure) */
  useEffect(() => {
    let n = 0;
    const make = (): FeedRow => ({
      id: n,
      ev: EVENTS[n++ % EVENTS.length],
      time: new Date().toTimeString().slice(0, 8),
    });
    const initial: FeedRow[] = [];
    for (let k = 0; k < 4; k++) initial.unshift(make());
    setFeed(initial);
    if (reduce) return;
    const id = setInterval(() => setFeed((f) => [make(), ...f].slice(0, 6)), 2300);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="board" ref={boardRef}>
      <div className="board-top">
        <b>
          <T fr="Mes systèmes en direct" en="My systems, live" />
        </b>
        <span className="board-live">
          <i />
          <T fr="en ligne" en="online" />
        </span>
      </div>
      <canvas
        id="net"
        ref={canvasRef}
        aria-label="Animation : utilisateurs connectés à Objectif Canada et à l’écosystème k-tika, où Dice Game et Khonamis partagent un même porte-monnaie électronique"
      />
      <span className="board-note fr">Simulation illustrative</span>
      <span className="board-note en">Illustrative simulation</span>
      <div className="feed" aria-hidden="true">
        {feed.map((row) => (
          <div className="ev" key={row.id}>
            <i style={{ background: row.ev[0] }} />
            <span>
              <T fr={row.ev[1]} en={row.ev[2]} />
            </span>
            <span>{row.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
