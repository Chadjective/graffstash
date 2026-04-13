import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════
   GRAPHSTASH v0 — Graph Paper Edition
   graphstash.org teaser
   ═══════════════════════════════════════════ */

const SECTIONS = {
  graphStash: {
    title: "Graph Stash", sub: "Beautiful data, hidden away",
    coord: "(+y, −x)", accent: "#2670A9",
    sources: "r/dataisbeautiful · r/MapPorn · r/infographics",
  },
  graphStache: {
    title: "Graph 'Stache", sub: "The data behind the hair",
    coord: "(+y, +x)", accent: "#8B3A8B",
    sources: "Barber (2001) · AMI Taxonomy · Google Trends",
  },
  grafStash: {
    title: "Graff Stash", sub: "Street art from every wall on earth",
    coord: "(−y, −x)", accent: "#2D7D46",
    sources: "r/graffiti · r/streetart · r/Murals",
  },
  grafStache: {
    title: "Graff 'Stache", sub: "Mustaches in the wild",
    coord: "(−y, +x)", accent: "#B8860B",
    sources: "Rare specimens · Field reports · Authenticated finds",
  },
};

const QMAP = [
  { key: "graphStash", pos: "topLeft" },
  { key: "graphStache", pos: "topRight" },
  { key: "grafStash", pos: "bottomLeft" },
  { key: "grafStache", pos: "bottomRight" },
];

const STACHE_L = "M200 120 C200 120 160 130 130 110 C100 90 80 95 60 100 C40 105 20 95 10 80 C0 65 10 40 30 35 C50 30 70 45 90 55 C110 65 130 60 150 50 C170 40 185 30 200 25";
const STACHE_R = "M200 25 C215 30 230 40 250 50 C270 60 290 65 310 55 C330 45 350 30 370 35 C390 40 400 65 390 80 C380 95 360 105 340 100 C320 95 300 90 270 110 C240 130 200 120";

const QUOTES = [
  { text: "Since I don't smoke, I decided to grow a mustache — it is better for the health.", author: "Salvador Dalí", year: 1954 },
  { text: "The curious thing about that moustache and goatee is that when you look at the Mona Lisa, it becomes a man.", author: "Marcel Duchamp", year: 1919 },
  { text: "A man without a mustache is a man without a soul.", author: "Confucius", note: "[citation needed]" },
  { text: "A kiss without a mustache is like an egg without salt.", author: "Rose Wilder Lane" },
  { text: "Gray hair shows age; a beard shows maturity; a mustache shows impudence.", author: "Yoruba Proverb" },
  { text: "Looking for peace is like looking for a turtle with a mustache.", author: "Ajahn Chah" },
];

const INK = "#2C2418";
const PAPER = "#F7F5EF";
const GRID_LIGHT = "#D4E4F0";
const GRID_DARK = "#B8D0E4";
const PENCIL = "#8B8378";

// ── Mustache Dow Ticker ──
function MustacheDow() {
  const [p, setP] = useState(42069.17);
  const [d, setD] = useState(3.14);
  useEffect(() => {
    const iv = setInterval(() => {
      setP(v => Math.max(38000, v + (Math.random() - 0.48) * 60));
      setD(v => v + (Math.random() - 0.48) * 0.2);
    }, 2800);
    return () => clearInterval(iv);
  }, []);
  const up = d >= 0;
  const c = up ? "#2D7D46" : "#A0522D";
  const arrow = up ? "▲" : "▼";
  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
      background: PAPER, borderTop: `1px solid ${GRID_DARK}`,
      padding: "6px 0", overflow: "hidden",
    }}>
      <div style={{
        display: "flex", gap: 40, animation: "scroll 28s linear infinite",
        fontFamily: "'IBM Plex Mono',monospace", fontSize: 10,
        whiteSpace: "nowrap", color: PENCIL, letterSpacing: 0.5,
      }}>
        {[0, 1, 2].map(i => (
          <span key={i}>
            {" "}MSDOW <span style={{ color: c }}>{arrow} {p.toFixed(2)}</span> ({up ? "+" : ""}{d.toFixed(2)}%)
            {"   "}·{"   "}WHSK <span style={{ color: c }}>{arrow} {(p * 0.073).toFixed(2)}</span>
            {"   "}·{"   "}HBAR <span style={{ color: "#2D7D46" }}>▲ {(p * 0.0012).toFixed(4)}</span>
            {"   "}·{"   "}CHEV <span style={{ color: c }}>{arrow} {(p * 0.31).toFixed(2)}</span>
            {"   "}·{"   "}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Graph Paper Background ──
function GraphPaper() {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
      backgroundImage: `
        linear-gradient(${GRID_LIGHT} 1px, transparent 1px),
        linear-gradient(90deg, ${GRID_LIGHT} 1px, transparent 1px),
        linear-gradient(${GRID_LIGHT}66 0.5px, transparent 0.5px),
        linear-gradient(90deg, ${GRID_LIGHT}66 0.5px, transparent 0.5px)
      `,
      backgroundSize: "80px 80px, 80px 80px, 16px 16px, 16px 16px",
      backgroundPosition: "center center",
    }} />
  );
}

// ── Rabbit Hole Page ──
function RabbitHole({ section, onBack }) {
  const s = SECTIONS[section];
  const [visible, setVisible] = useState(false);
  const [quoteIdx] = useState(Math.floor(Math.random() * QUOTES.length));
  const q = QUOTES[quoteIdx];

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ width: "100vw", height: "100vh", background: PAPER, overflow: "hidden", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;1,400&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet" />
      <GraphPaper />

      <div style={{
        position: "relative", zIndex: 1,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        width: "100%", height: "100%",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "all 1s cubic-bezier(0.22,1,0.36,1)",
      }}>
        {/* Section label */}
        <p style={{
          fontFamily: "'IBM Plex Mono',monospace", fontSize: 10,
          color: PENCIL, letterSpacing: 4, marginBottom: 8,
        }}>
          {s.coord}
        </p>

        <h1 style={{
          fontFamily: "'EB Garamond',serif", fontSize: "clamp(24px,5vw,40px)",
          fontWeight: 500, color: s.accent, margin: 0,
          letterSpacing: 1,
        }}>
          {s.title}
        </h1>

        <p style={{
          fontFamily: "'IBM Plex Mono',monospace", fontSize: 11,
          color: PENCIL, marginTop: 6,
        }}>
          {s.sub}
        </p>

        {/* THE LINE */}
        <div style={{
          marginTop: 56, marginBottom: 56,
          opacity: visible ? 1 : 0,
          transition: "opacity 1.2s ease 0.5s",
          maxWidth: 480, textAlign: "center",
          padding: "0 24px",
        }}>
          <p style={{
            fontFamily: "'EB Garamond',serif",
            fontSize: "clamp(22px,4.5vw,38px)",
            fontStyle: "italic",
            color: INK,
            lineHeight: 1.4,
          }}>
            You have no idea how deep this mustache hole goes.
          </p>
        </div>

        {/* Sources */}
        <div style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 1.2s ease 0.9s",
          textAlign: "center",
        }}>
          <p style={{
            fontFamily: "'IBM Plex Mono',monospace", fontSize: 9,
            color: PENCIL, letterSpacing: 3, marginBottom: 10,
            textTransform: "uppercase",
          }}>
            Sources under review
          </p>
          <p style={{
            fontFamily: "'IBM Plex Mono',monospace", fontSize: 10,
            color: `${s.accent}99`,
          }}>
            {s.sources}
          </p>
        </div>

        {/* Quote */}
        <div style={{
          marginTop: 56, maxWidth: 420, textAlign: "center",
          padding: "0 24px",
          opacity: visible ? 1 : 0,
          transition: "opacity 1.2s ease 1.4s",
        }}>
          <p style={{
            fontFamily: "'EB Garamond',serif", fontSize: 16,
            color: PENCIL, lineHeight: 1.6, fontStyle: "italic",
          }}>
            "{q.text}"
          </p>
          <p style={{
            fontFamily: "'IBM Plex Mono',monospace", fontSize: 9,
            color: `${PENCIL}99`, marginTop: 10,
          }}>
            — {q.author}{q.year ? `, ${q.year}` : ""}
            {q.note ? ` ${q.note}` : ""}
          </p>
        </div>

        {/* Back */}
        <button onClick={onBack} style={{
          marginTop: 48, background: "none",
          border: `1px solid ${GRID_DARK}`, color: PENCIL,
          fontFamily: "'IBM Plex Mono',monospace", fontSize: 10,
          padding: "8px 20px", borderRadius: 0, cursor: "pointer",
          letterSpacing: 2, transition: "all 0.3s ease",
        }}>
          ← Return to origin
        </button>

        {/* Status */}
        <p style={{
          marginTop: 20, fontFamily: "'IBM Plex Mono',monospace",
          fontSize: 9, color: `${PENCIL}55`, letterSpacing: 2,
          opacity: visible ? 1 : 0, transition: "opacity 1.2s ease 1.8s",
        }}>
          The archive is being cataloged
        </p>
      </div>

      <MustacheDow />
      <style>{GLOBAL_CSS}</style>
    </div>
  );
}

// ── Landing Page ──
function Landing({ onNavigate }) {
  const [phase, setPhase] = useState(0);
  const [hQ, setHQ] = useState(null);
  const [hTime, setHTime] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase(1), 3600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!hQ) { setHTime(0); return; }
    const iv = setInterval(() => setHTime(t => t + 100), 100);
    return () => clearInterval(iv);
  }, [hQ]);

  const deep = hTime > 900;

  return (
    <div style={{ width: "100vw", height: "100vh", background: PAPER, overflow: "hidden", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;1,400&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet" />
      <GraphPaper />

      {/* ── PHASE 0: Magritte ── */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 10,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        opacity: phase === 0 ? 1 : 0,
        transition: "opacity 1s ease",
        pointerEvents: "none",
      }}>
        <svg viewBox="0 0 400 140" style={{
          width: "min(55vw,340px)",
          filter: `drop-shadow(0 2px 4px ${INK}22)`,
        }}>
          <path
            d={STACHE_L + " " + STACHE_R.replace("M200 25 ", "")}
            fill="none" stroke={INK} strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="900" strokeDashoffset="900"
            style={{ animation: "draw 2.6s ease forwards" }}
          />
        </svg>
        <p style={{
          fontFamily: "'EB Garamond',serif",
          fontSize: "clamp(20px,4vw,32px)",
          fontStyle: "italic",
          color: INK, marginTop: 32,
          animation: "fadeIn 0.8s ease 1.6s both",
        }}>
          Ceci est une moustache.
        </p>
        <p style={{
          fontFamily: "'IBM Plex Mono',monospace",
          fontSize: 10, color: PENCIL,
          letterSpacing: 3, marginTop: 10,
          animation: "fadeIn 0.8s ease 2.2s both",
        }}>
          This is a mustache.
        </p>
      </div>

      {/* ── PHASE 1: Cartesian Plane ── */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 5,
        opacity: phase === 1 ? 1 : 0,
        transition: "opacity 1.2s ease 0.3s",
        pointerEvents: phase === 1 ? "auto" : "none",
      }}>
        {/* Axes — darker than grid, like hand-drawn lines */}
        <div style={{
          position: "absolute", top: "50%", left: "5%", right: "5%",
          height: 0, borderTop: `1.5px solid ${INK}30`,
        }} />
        <div style={{
          position: "absolute", left: "50%", top: "5%", bottom: "5%",
          width: 0, borderLeft: `1.5px solid ${INK}30`,
        }} />

        {/* Axis tick marks */}
        {[...Array(9)].map((_, i) => (
          <div key={`xt${i}`} style={{
            position: "absolute", top: "50%", left: `${10 + i * 10}%`,
            width: 1, height: 6, background: `${INK}20`,
            transform: "translateY(-3px)",
          }} />
        ))}
        {[...Array(9)].map((_, i) => (
          <div key={`yt${i}`} style={{
            position: "absolute", left: "50%", top: `${10 + i * 10}%`,
            height: 1, width: 6, background: `${INK}20`,
            transform: "translateX(-3px)",
          }} />
        ))}

        {/* Axis labels */}
        <span style={{ ...S.axisLabel, top: "50%", right: 10, transform: "translateY(10px)" }}>+'stache →</span>
        <span style={{ ...S.axisLabel, top: "50%", left: 10, transform: "translateY(10px)" }}>← stash</span>
        <span style={{ ...S.axisLabel, top: 16, left: "50%", transform: "translateX(8px)" }}>↑ graph</span>
        <span style={{ ...S.axisLabel, bottom: 32, left: "50%", transform: "translateX(8px)" }}>↓ graff</span>

        {/* Origin marker */}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(6px, 6px)",
          fontFamily: "'IBM Plex Mono',monospace",
          fontSize: 9, color: `${PENCIL}66`,
        }}>
          0,0
        </div>

        {/* Title */}
        <div style={{ position: "absolute", top: 16, left: 16, zIndex: 10, animation: "fadeIn 0.8s ease both" }}>
          <h1 style={{
            fontFamily: "'EB Garamond',serif",
            fontSize: "clamp(18px,3.5vw,30px)", fontWeight: 500,
            color: INK, margin: 0, letterSpacing: 2,
          }}>
            Graphstash
          </h1>
          <p style={{
            fontFamily: "'IBM Plex Mono',monospace",
            fontSize: 9, color: PENCIL, marginTop: 3, letterSpacing: 2,
          }}>
            graph · graff · stash · 'stache
          </p>
        </div>

        {/* Top right label */}
        <div style={{
          position: "absolute", top: 18, right: 16, textAlign: "right",
          animation: "fadeIn 0.8s ease 0.3s both",
        }}>
          <p style={{
            fontFamily: "'IBM Plex Mono',monospace",
            fontSize: 9, color: `${PENCIL}77`, letterSpacing: 2,
          }}>
            A digital exhibition
          </p>
        </div>

        {/* Center Mustache */}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(65vw,400px)", aspectRatio: "400/140",
          zIndex: 5, pointerEvents: "none",
        }}>
          <svg viewBox="0 0 400 140" style={{
            width: "100%", height: "100%",
            filter: `drop-shadow(0 1px 2px ${INK}11)`,
            overflow: "visible",
          }}>
            <defs>
              <clipPath id="cl-tl"><rect x="0" y="0" width="200" height="70" /></clipPath>
              <clipPath id="cl-tr"><rect x="200" y="0" width="200" height="70" /></clipPath>
              <clipPath id="cl-bl"><rect x="0" y="70" width="200" height="70" /></clipPath>
              <clipPath id="cl-br"><rect x="200" y="70" width="200" height="70" /></clipPath>
            </defs>
            {[
              { clip: "cl-tl", q: "topLeft", k: "graphStash", path: STACHE_L },
              { clip: "cl-tr", q: "topRight", k: "graphStache", path: STACHE_R },
              { clip: "cl-bl", q: "bottomLeft", k: "grafStash", path: STACHE_L },
              { clip: "cl-br", q: "bottomRight", k: "grafStache", path: STACHE_R },
            ].map(({ clip, q, k, path }) => (
              <g key={q} clipPath={`url(#${clip})`}
                style={{ opacity: hQ === q ? 0.08 : 0.7, transition: "opacity 0.5s ease" }}>
                <path d={path} fill="none"
                  stroke={hQ === q ? SECTIONS[k].accent : INK}
                  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Interactive Quadrants */}
        {QMAP.map(({ key, pos }) => {
          const s = SECTIONS[key];
          const isH = hQ === pos;
          const isTop = pos.includes("top");
          const isLeft = pos.includes("Left");
          const showDetail = isH && hQ === pos && deep;

          return (
            <div key={pos}
              onMouseEnter={() => setHQ(pos)}
              onMouseLeave={() => { setHQ(null); setHTime(0); }}
              onClick={() => onNavigate(key)}
              style={{
                position: "absolute",
                top: isTop ? 0 : "50%", left: isLeft ? 0 : "50%",
                width: "50%", height: "50%", cursor: "pointer",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                background: isH ? `${s.accent}08` : "transparent",
                transition: "background 0.4s ease", zIndex: 6,
              }}
            >
              <div style={{
                opacity: isH ? 1 : 0,
                transform: isH ? "scale(1)" : "scale(0.95)",
                transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
                textAlign: "center", padding: 14,
              }}>
                <p style={{
                  fontFamily: "'IBM Plex Mono',monospace",
                  fontSize: 9, color: `${s.accent}88`,
                  letterSpacing: 3, marginBottom: 6,
                }}>
                  {s.coord}
                </p>
                <h2 style={{
                  fontFamily: "'EB Garamond',serif",
                  fontSize: "clamp(16px,2.8vw,26px)", fontWeight: 500,
                  color: s.accent, margin: 0, lineHeight: 1.2,
                }}>
                  {s.title}
                </h2>
                <p style={{
                  fontFamily: "'IBM Plex Mono',monospace",
                  fontSize: 10, color: `${PENCIL}99`,
                  marginTop: 8, maxWidth: 180, lineHeight: 1.4,
                  opacity: showDetail ? 1 : 0,
                  transform: showDetail ? "translateY(0)" : "translateY(4px)",
                  transition: "all 0.4s ease",
                }}>
                  {s.sub}
                </p>
                <div style={{
                  marginTop: 14,
                  opacity: showDetail ? 1 : 0,
                  transition: "opacity 0.3s ease 0.1s",
                }}>
                  <span style={{
                    fontFamily: "'IBM Plex Mono',monospace",
                    fontSize: 9, letterSpacing: 2, color: s.accent,
                    borderBottom: `1px solid ${s.accent}44`,
                    paddingBottom: 2,
                  }}>Enter →</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Magritte echo */}
        <p style={{
          position: "absolute", bottom: 30, left: "50%",
          transform: "translateX(-50%)", zIndex: 10,
          fontFamily: "'EB Garamond',serif",
          fontStyle: "italic", fontSize: 11, color: `${PENCIL}33`,
        }}>
          ceci est une moustache
        </p>
      </div>

      <MustacheDow />
      <style>{GLOBAL_CSS}</style>
    </div>
  );
}

// ── App ──
export default function Graphstash() {
  const [view, setView] = useState("landing");
  const [section, setSection] = useState(null);

  if (view === "hole") {
    return <RabbitHole section={section} onBack={() => setView("landing")} />;
  }
  return <Landing onNavigate={(key) => { setSection(key); setView("hole"); }} />;
}

// ── Shared Styles ──
const S = {
  axisLabel: {
    position: "absolute",
    fontFamily: "'IBM Plex Mono',monospace",
    fontSize: 9, color: `${PENCIL}55`, letterSpacing: 1,
  },
};

const GLOBAL_CSS = `
  *{box-sizing:border-box;margin:0;padding:0}
  body{margin:0;background:${PAPER};overflow:hidden}
  @keyframes draw{from{stroke-dashoffset:900}to{stroke-dashoffset:0}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-33.33%)}}
  button:hover{background:${GRID_LIGHT}44 !important;border-color:${PENCIL}44 !important}
`;
