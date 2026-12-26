import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { DOMAIN_LABEL, assess, minuteOf } from "@/lib/wedding/engine";
import { DOMAIN_IDS, type DomainId, type Simulation, type Wedding } from "@/lib/wedding/types";
import { DOMAIN_ICON } from "./icons";

type Layer = "prevu" | "simule" | "reel";

const SIZE = 640;
const C = 320;

function polar(radius: number, index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  return { x: C + Math.cos(angle) * radius, y: C + Math.sin(angle) * radius, angle };
}

export function Dial({ wedding, sim }: { wedding: Wedding; sim: Simulation | null }) {
  const [mode, setMode] = useState<"ensemble" | "etsi" | "jour">("ensemble");
  const [layer, setLayer] = useState<Layer>("prevu");
  const [minute, setMinute] = useState(minuteOf(wedding.ceremonyStart));
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [list, setList] = useState(false);
  const [picked, setPicked] = useState<DomainId>("calendrier");
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing || mode !== "jour") return;
    const id = window.setInterval(() => setMinute((m) => (m + speed) % 1440), 200);
    return () => window.clearInterval(id);
  }, [playing, speed, mode]);

  const beats = layer === "simule" && sim ? sim.draft.timeline : wedding.timeline;
  const chain = new Set(sim?.chain ?? []);
  const report = layer === "simule" && sim ? sim.after : assess(wedding);
  const alerts = useMemo(() => {
    const map = new Map<DomainId, "watch" | "blocking">();
    for (const alert of report.alerts) {
      if (alert.severity === "info") continue;
      if (!map.has(alert.domain) || alert.severity === "blocking") map.set(alert.domain, alert.severity);
    }
    return map;
  }, [report]);

  const needle = polar(168, minute, 1440);

  return (
    <section className="dial-wrap" ref={wrap}>
      <div className="subpage-heading">
        <div>
          <h1>Cadran</h1>
          <p>Douze domaines, trois lectures. Rien ne se commande depuis le cercle.</p>
        </div>
      </div>
      <div className="dial-toolbar" role="toolbar" aria-label="Lecture du cadran">
        {(
          [
            ["ensemble", "Ensemble"],
            ["etsi", "Et si…"],
            ["jour", "Jour J"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>
            {label}
          </button>
        ))}
        <button type="button" aria-pressed={list} onClick={() => setList((v) => !v)}>
          {list ? "Cercle" : "Liste"}
        </button>
        <button
          type="button"
          onClick={() => {
            const node = wrap.current;
            if (!node) return;
            if (document.fullscreenElement) void document.exitFullscreen();
            else void node.requestFullscreen?.();
          }}
        >
          Plein écran
        </button>
      </div>
      {list ? (
        <div className="domain-list">
          {DOMAIN_IDS.map((id) => {
            const Icon = DOMAIN_ICON[id];
            return (
              <button key={id} type="button" onClick={() => setPicked(id)}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <Icon size={15} /> {DOMAIN_LABEL[id]}
                </span>
                <span className={alerts.get(id) === "blocking" ? "pill-blocking" : alerts.get(id) === "watch" ? "pill-watch" : "pill-info"}>
                  {chain.has(id) ? "lié" : alerts.get(id) ?? "stable"}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="dial-stage">
          <div className="dial-plot">
            <svg className="dial-svg" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Cadran du mariage">
              <circle cx={C} cy={C} r="230" fill="#fff" stroke="#eceae6" />
              <circle cx={C} cy={C} r="150" fill="#fbfbfa" stroke="#f0f0ec" />
              {mode === "jour" &&
                Array.from({ length: 144 }, (_, i) => {
                  const inner = polar(i % 6 === 0 ? 188 : 198, i, 144);
                  const outer = polar(210, i, 144);
                  return <line key={i} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke={i % 6 === 0 ? "#101010" : "#ddd"} strokeWidth={i % 6 === 0 ? 1.2 : 0.6} />;
                })}
              {mode === "jour" &&
                beats.map((beat) => {
                  const spot = polar(beat.track === "ceremonie" ? 120 : beat.track === "prestataires" ? 98 : beat.track === "logistique" ? 76 : 54, minuteOf(beat.time), 1440);
                  return <circle key={beat.id} cx={spot.x} cy={spot.y} r="4" fill="#607664" />;
                })}
              {mode === "jour" && <line x1={C} y1={C} x2={needle.x} y2={needle.y} stroke="#101010" strokeWidth="1.4" />}
              {Array.from({ length: 12 }, (_, i) => {
                const ring = polar(18, i, 12);
                return <circle key={i} cx={C + Math.cos((i / 12) * Math.PI * 2) * 14} cy={C + Math.sin((i / 12) * Math.PI * 2) * 14} r="16" fill="none" stroke={["#7ec8c3", "#7eb6e6", "#b7a6e3", "#e3a8c4"][i % 4]} strokeWidth="0.7" opacity="0.9" />;
              })}
              <text x={C} y={C + 5} textAnchor="middle" fontSize="18" fontFamily="Georgia, serif">
                {mode === "ensemble" ? "AIME" : mode === "etsi" ? "Si…" : `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`}
              </text>
            </svg>
            {DOMAIN_IDS.map((id, index) => {
              const Icon = DOMAIN_ICON[id];
              const pos = polar(248, index, 12);
              const severity = alerts.get(id);
              const on = picked === id || (mode === "etsi" && chain.has(id));
              return (
                <button
                  key={id}
                  type="button"
                  className={`dial-node${on ? " on" : ""}${severity ? ` ${severity}` : ""}`}
                  style={{ left: `${(pos.x / SIZE) * 100}%`, top: `${(pos.y / SIZE) * 100}%`, transform: "translate(-50%, -50%)" }}
                  aria-label={DOMAIN_LABEL[id]}
                  aria-pressed={picked === id}
                  onClick={() => setPicked(id)}
                >
                  <Icon />
                </button>
              );
            })}
          </div>
          <aside className="dial-side">
            <span className="section-kicker">{DOMAIN_LABEL[picked]}</span>
            <h2 style={{ fontWeight: 500, letterSpacing: "-0.4px", margin: 0 }}>{detailTitle(mode, wedding, sim)}</h2>
            <p className="quiet-note" style={{ display: "block" }}>
              {detailBody(mode, picked, wedding, sim)}
            </p>
            {mode === "jour" && (
              <div className="dial-toolbar">
                <button type="button" onClick={() => setPlaying((v) => !v)} aria-pressed={playing}>
                  {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? "Pause" : "Lecture"}
                </button>
                {[1, 5, 15].map((value) => (
                  <button key={value} type="button" aria-pressed={speed === value} onClick={() => setSpeed(value)}>
                    ×{value}
                  </button>
                ))}
                {(
                  [
                    ["prevu", "Prévu"],
                    ["simule", "Simulé"],
                    ["reel", "Réel"],
                  ] as const
                ).map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={layer === id} onClick={() => setLayer(id)}>
                    {label}
                  </button>
                ))}
                <label className="quiet-note">
                  Heure
                  <input
                    aria-label="Navigation temporelle"
                    type="range"
                    min={0}
                    max={1439}
                    value={minute}
                    onChange={(event) => setMinute(Number(event.target.value))}
                  />
                </label>
              </div>
            )}
            {mode === "jour" && (
              <div className="domain-list">
                {beats.map((beat) => (
                  <button key={beat.id} type="button" onClick={() => setMinute(minuteOf(beat.time))}>
                    <span>
                      {beat.time} · {beat.title}
                    </span>
                    <span>{beat.track}</span>
                  </button>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}

function detailTitle(mode: "ensemble" | "etsi" | "jour", wedding: Wedding, sim: Simulation | null) {
  if (mode === "etsi") return sim ? sim.label : "Aucune hypothèse en cours";
  if (mode === "jour") return `Journée de ${wedding.title}`;
  return wedding.place;
}

function detailBody(mode: "ensemble" | "etsi" | "jour", domain: DomainId, wedding: Wedding, sim: Simulation | null) {
  if (mode === "etsi" && sim) {
    const linked = sim.chain.includes(domain);
    return linked
      ? `Ce domaine entre dans la chaîne de « ${sim.label} ». ${sim.assumptions[0] ?? ""}`
      : "Ce domaine ne bouge pas dans l’hypothèse en cours.";
  }
  if (mode === "jour") return `Curfew noté ${wedding.curfew}. L’aiguille est un rejeu, pas une horloge connectée au lieu.`;
  return `Lecture globale. ${DOMAIN_LABEL[domain]} reste relié aux autres domaines par le graphe, sans action automatique.`;
}
