import { useEffect, useState } from "react";
import { DEFAULT_PREFS, type AccessPrefs } from "@/lib/wedding/inclusion";

const KEY = "aime-access-v1";

export function readPrefs(): AccessPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

export function applyPrefs(prefs: AccessPrefs) {
  const root = document.documentElement;
  root.dataset.a11yText = prefs.text;
  root.dataset.a11yIcons = prefs.icons;
  root.dataset.a11yContrast = prefs.contrast ? "1" : "0";
  root.dataset.a11ySpacing = prefs.spacing ? "1" : "0";
  root.dataset.a11yReadable = prefs.readable ? "1" : "0";
  root.dataset.a11yMotion = prefs.motion;
  root.dataset.a11yFocus = prefs.focus ? "1" : "0";
  root.dataset.a11ySimple = prefs.simple ? "1" : "0";
  root.dataset.a11yTargets = prefs.targets ? "1" : "0";
}

export function AccessButton() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<AccessPrefs>(DEFAULT_PREFS);
  useEffect(() => {
    const next = readPrefs();
    setPrefs(next);
    applyPrefs(next);
  }, []);
  function update(partial: Partial<AccessPrefs>) {
    const next = { ...prefs, ...partial };
    setPrefs(next);
    applyPrefs(next);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  return (
    <div className="access-dock">
      <button type="button" className="access-launch" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        Adapter
      </button>
      {open && (
        <div className="access-panel" role="dialog" aria-label="Réglages d’accessibilité">
          <p>Aucun diagnostic n’est demandé. Ce réglage reste sur cet appareil.</p>
          <label>Texte
            <select aria-label="Taille du texte" value={prefs.text} onChange={(event) => update({ text: event.target.value as AccessPrefs["text"] })}>
              <option value="1">Habituelle</option>
              <option value="1.15">Plus grande</option>
              <option value="1.3">Grande</option>
              <option value="1.5">Très grande</option>
            </select>
          </label>
          <label>Pictogrammes
            <select aria-label="Taille des pictogrammes" value={prefs.icons} onChange={(event) => update({ icons: event.target.value as AccessPrefs["icons"] })}>
              <option value="1">Habituels</option>
              <option value="1.25">Plus grands</option>
              <option value="1.5">Très grands</option>
            </select>
          </label>
          <label className="checkline"><input type="checkbox" checked={prefs.contrast} onChange={(event) => update({ contrast: event.target.checked })} /> Contraste renforcé</label>
          <label className="checkline"><input type="checkbox" checked={prefs.spacing} onChange={(event) => update({ spacing: event.target.checked })} /> Espacement des lignes</label>
          <label className="checkline"><input type="checkbox" checked={prefs.readable} onChange={(event) => update({ readable: event.target.checked })} /> Lisibilité renforcée</label>
          <label className="checkline"><input type="checkbox" checked={prefs.targets} onChange={(event) => update({ targets: event.target.checked })} /> Grandes surfaces</label>
          <label className="checkline"><input type="checkbox" checked={prefs.focus} onChange={(event) => update({ focus: event.target.checked })} /> Concentration</label>
          <label className="checkline"><input type="checkbox" checked={prefs.simple} onChange={(event) => update({ simple: event.target.checked })} /> Navigation simplifiée</label>
          <label>Mouvement
            <select aria-label="Mouvement" value={prefs.motion} onChange={(event) => update({ motion: event.target.value as AccessPrefs["motion"] })}>
              <option value="systeme">Selon le système</option>
              <option value="reduit">Réduit</option>
              <option value="aucun">Sans mouvement</option>
            </select>
          </label>
          <a href="/accessibilite-inclusion">Communication, continuité, logement</a>
        </div>
      )}
    </div>
  );
}
