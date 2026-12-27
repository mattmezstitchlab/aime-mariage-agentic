import { useState } from "react";

const STEPS = [
  "Une capsule individuelle.",
  "Une seconde capsule, indépendante.",
  "Leur rapprochement est volontaire.",
  "Un espace commun apparaît.",
  "Seules les connexions autorisées sont tracées.",
  "Les agents concernés se montrent. Ils n’agissent pas seuls.",
  "Le lien peut être modifié, ou terminé.",
  "Les deux identités restent.",
];

export function BondStory() {
  const [step, setStep] = useState(0);
  const near = step >= 2;
  const common = step >= 3 && step < 7;
  const ended = step >= 6;
  return (
    <div className="bond-story">
      <div className="bond-stage" aria-hidden="true">
        <span className={near ? "bond-cap near" : "bond-cap"} style={ended ? { transform: "translateX(-24px)" } : undefined}>ME</span>
        {common && <i className="bond-plus">+</i>}
        <span className={near ? "bond-cap near right" : "bond-cap right"} style={ended ? { transform: "translateX(24px)" } : undefined}>ME</span>
      </div>
      <p>{STEPS[step]}</p>
      <div className="chain">
        <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))}>Précédent</button>
        <button type="button" onClick={() => setStep((value) => Math.min(STEPS.length - 1, value + 1))}>Suivant</button>
      </div>
      <p className="quiet-note">Étape {step + 1} sur {STEPS.length}. Le mouvement s’arrête si le système demande moins d’animation. Rien n’est engagé.</p>
    </div>
  );
}
