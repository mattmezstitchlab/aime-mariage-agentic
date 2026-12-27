import type { ReactNode } from "react";
import { marksOf } from "@/lib/design/glyphs";
import type { AgentStatus } from "@/lib/wedding/ops";

export const ICON_SIZES = [16, 24, 32, 48, 64, 96] as const;
export type IconSize = (typeof ICON_SIZES)[number];

const STATUS_NAME: Record<AgentStatus, string> = {
  disponible: "Disponible",
  en_veille: "En veille",
  mobilise: "Mobilisé",
  en_analyse: "En analyse",
  mission_en_cours: "Mission en cours",
  information_manquante: "Information manquante",
  proposition_disponible: "Proposition disponible",
  validation_attendue: "Validation attendue",
  mission_terminee: "Mission terminée",
  bloque: "Bloqué",
  desactive: "Désactivé",
  non_implemente: "Non implémenté",
};

export function AgentIcon({
  id,
  title,
  size = 48,
  status = "disponible",
  stroke = 1.15,
}: {
  id: string;
  title?: string;
  size?: IconSize | number;
  status?: AgentStatus;
  stroke?: number;
}) {
  const label = `${title ?? id}, ${STATUS_NAME[status]}`;
  const ring = ringOf(status);
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label={label} style={{ color: "#111", display: "block" }}>
      <title>{label}</title>
      <circle cx="32" cy="32" r="30" fill="#fff" stroke="currentColor" strokeWidth="0.8" strokeDasharray={ring.dash} strokeLinecap="round" />
      {ring.extra}
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(10 10) scale(1.83)">
        {marksOf(id).map((mark, index) => {
          if (mark.k === "p") return <path key={index} d={mark.d} />;
          if (mark.k === "c") return <circle key={index} cx={mark.cx} cy={mark.cy} r={mark.r} />;
          if (mark.k === "l") return <line key={index} x1={mark.x1} y1={mark.y1} x2={mark.x2} y2={mark.y2} />;
          return <rect key={index} x={mark.x} y={mark.y} width={mark.w} height={mark.h} rx={mark.rx ?? 0} />;
        })}
      </g>
    </svg>
  );
}

function ringOf(status: AgentStatus): { dash?: string; extra?: ReactNode } {
  const sw = 0.9;
  if (status === "en_veille") return { dash: "2.2 2.4" };
  if (status === "mobilise") return { extra: <circle cx="32" cy="32" r="26.5" fill="none" stroke="currentColor" strokeWidth={sw} /> };
  if (status === "en_analyse" || status === "mission_en_cours") {
    return { extra: <path d="M32 2 A30 30 0 0 1 58 44" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /> };
  }
  if (status === "proposition_disponible") return { extra: <path d="M32 1.2 l2.2 2.2 l-2.2 2.2 l-2.2-2.2 z" fill="none" stroke="currentColor" strokeWidth={sw} /> };
  if (status === "validation_attendue") return { extra: <circle cx="32" cy="2.4" r="1.5" fill="currentColor" stroke="none" /> };
  if (status === "information_manquante") return { dash: "168 20" };
  if (status === "mission_terminee") return { extra: <path d="M46 50.5 l2.4 2.4 l5-5.4" fill="none" stroke="currentColor" strokeWidth="1.2" /> };
  if (status === "bloque") return { extra: <path d="M22 42 L42 22" fill="none" stroke="currentColor" strokeWidth={sw} /> };
  if (status === "desactive") return { dash: "1 3.2" };
  if (status === "non_implemente") return { dash: "1.2 2.8" };
  return {};
}
