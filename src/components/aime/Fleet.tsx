import { useState } from "react";
import { OPS, survey, type AgentStatus, type AgentView } from "@/lib/wedding/ops";
import type { Wedding } from "@/lib/wedding/types";
import { AgentIcon } from "./AgentIcon";

const STATUS_LABEL: Record<AgentStatus, string> = {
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

export function FleetBoard({ wedding }: { wedding: Wedding }) {
  const agents = survey(wedding);
  const [selected, setSelected] = useState<string>(agents[0]?.id ?? "budget");
  const current = agents.find((agent) => agent.id === selected) ?? agents[0];
  const operational = agents.filter((agent) => agent.capability !== "externe" && agent.status !== "non_implemente" && agent.status !== "desactive").length;
  const mobilized = agents.filter((agent) => ["mobilise", "en_analyse", "mission_en_cours", "proposition_disponible", "validation_attendue", "information_manquante"].includes(agent.status)).length;
  const done = agents.filter((agent) => agent.status === "mission_terminee").length;
  const ongoing = agents.filter((agent) => agent.status === "mission_en_cours" || agent.status === "en_analyse").length;
  const waiting = agents.filter((agent) => agent.status === "validation_attendue").length;
  const alerts = agents.filter((agent) => agent.status === "bloque" || agent.status === "information_manquante").length;
  const dues = (wedding.agency?.missions ?? []).flatMap((mission) => mission.installments.filter((row) => row.status === "prevue").map((row) => `${mission.role} ${row.due}`)).slice(0, 3);
  const archive = (wedding.roles ?? []).filter((role) => role.holder.trim());
  const poles = [
    ["coordinateur", "Coordinateurs"],
    ["direction", "Direction"],
    ["metier", "Métier"],
    ["administratif", "Administration"],
    ["civil", "Vie civile"],
    ["protection", "Protection"],
    ["integrite", "Intégrité"],
    ["inclusion", "Inclusion"],
  ] as const;

  return (
    <>
      <section className="feature-grid">
        <article className="feature-card">
          <small>OPÉRATIONNELS</small>
          <strong>{operational}</strong>
        </article>
        <article className="feature-card">
          <small>MOBILISÉS</small>
          <strong>{mobilized}</strong>
        </article>
        <article className="feature-card">
          <small>TERMINÉES</small>
          <strong>{done}</strong>
        </article>
        <article className="feature-card">
          <small>EN COURS</small>
          <strong>{ongoing}</strong>
        </article>
        <article className="feature-card">
          <small>DÉCISIONS ATTENDUES</small>
          <strong>{waiting}</strong>
        </article>
        <article className="feature-card">
          <small>ALERTES</small>
          <strong>{alerts}</strong>
        </article>
      </section>
      <p className="quiet-note">Prochaines échéances : {dues.length ? dues.join(" · ") : "aucune échéance ouverte"}.</p>
      {archive.length > 0 && <p className="quiet-note">Nominations humaines conservées dans l’archive, sans effet sur la flotte : {[...new Set(archive.map((role) => role.holder))].join(", ")}.</p>}
      {poles.map(([pole, label]) => (
        <section className="view-section" key={pole}>
          <span className="section-kicker">{label}</span>
          <div className="fleet-grid">
            {agents
              .filter((agent) => agent.pole === pole)
              .map((agent) => (
                <button key={agent.id} type="button" className={agent.id === current?.id ? "fleet-mark on" : "fleet-mark"} aria-pressed={agent.id === current?.id} onClick={() => setSelected(agent.id)}>
                  <AgentIcon id={agent.id} title={agent.title} size={64} status={agent.status} />
                  <span>{agent.title}</span>
                  <small>{STATUS_LABEL[agent.status]}</small>
                </button>
              ))}
          </div>
        </section>
      ))}
      {current && <AgentSheet agent={current} agents={agents} onSelect={setSelected} />}
      <p className="quiet-note">{OPS.length} agents au registre. Les mariés n’en recrutent aucun.</p>
    </>
  );
}

function AgentSheet({ agent, agents, onSelect }: { agent: AgentView; agents: AgentView[]; onSelect: (id: string) => void }) {
  const links = agent.dependsOn.map((id) => agents.find((item) => item.id === id)).filter((item): item is AgentView => Boolean(item));
  return (
    <article className="decision-card">
      <div className="decision-card-top">
        <span className="category-tag">{agent.coordinator}</span>
        <span className={agent.status === "bloque" || agent.status === "non_implemente" ? "decision-status pending" : "decision-status"}>
          <i />
          {STATUS_LABEL[agent.status]}
        </span>
      </div>
      <h2>{agent.title}</h2>
      <p>{agent.result}</p>
      <p className="feature-detail">Suite : {agent.next}</p>
      <p className="feature-detail">Objectif : {agent.objective}</p>
      <p className="feature-detail">Missions : {agent.missions.join(" · ")}</p>
      <p className="feature-detail">Données : {agent.data}. Règle : {agent.rules}</p>
      <p className="feature-detail">
        {agent.capability === "executable" ? "Exécutable localement" : agent.capability === "partiel" ? "Partiel : préparation seulement" : "Dépend d’un service externe"} · {agent.autonomy} · {agent.permissions}
      </p>
      <p className="feature-detail">Connexions : {agent.dependsOn.length ? agent.dependsOn.join(", ") : "aucune"}{agent.blockedBy ? ` · Blocage : ${agent.blockedBy}` : ""}</p>
      <p className="feature-detail">Réussite : {agent.success}</p>
      {links.length > 0 && (
        <div className="fleet-links">
          {links.map((link) => (
            <button key={link.id} type="button" className="fleet-mark" onClick={() => onSelect(link.id)}>
              <AgentIcon id={link.id} title={link.title} size={32} status={link.status} />
              <span>{link.title}</span>
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
