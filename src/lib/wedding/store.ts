import { create } from "zustand";
import { freshLibrary, DEMO_ID, demoWedding } from "./seed.ts";
import { applyHypothesis, genesis, parseLibrary, weddingFromScenario, withMemory } from "./engine.ts";
import type { Creation, Hypothesis, Library, ScenarioId, Wedding } from "./types.ts";

const KEY = "aime-mariage-v2";

type State = {
  library: Library;
  hydrated: boolean;
  hydrate: () => void;
  setActive: (id: string) => void;
  setConsent: (consent: boolean) => void;
  patch: (recipe: (w: Wedding) => Wedding, reason: string) => void;
  patchSilent: (recipe: (w: Wedding) => Wedding) => void;
  applyHypothesis: (hypothesis: Hypothesis, reason: string) => void;
  addCreation: (creation: Creation) => void;
  createScenario: (text: string, id: ScenarioId) => void;
  resetDemo: () => void;
  restore: (raw: string) => string | null;
};

function persist(library: Library) {
  try {
    localStorage.setItem(KEY, JSON.stringify(library));
  } catch {
    /* private mode */
  }
}

function commit(library: Library, set: (partial: Partial<State>) => void) {
  persist(library);
  set({ library });
}

export const useWedding = create<State>((set, get) => ({
  library: freshLibrary(),
  hydrated: false,
  hydrate: () => {
    if (get().hydrated) return;
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        set({ hydrated: true });
        return;
      }
      const parsed = parseLibrary(raw);
      if (parsed.ok) {
        const demo = demoWedding();
        const weddings = parsed.library.weddings.map((item) => (item.id === DEMO_ID && !item.agency ? { ...item, agency: demo.agency } : item));
        set({ library: { ...parsed.library, weddings, consent: get().library.consent && parsed.library.consent }, hydrated: true });
      } else set({ hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  },
  setActive: (id) => {
    const library = get().library;
    if (!library.weddings.some((w) => w.id === id)) return;
    commit({ ...library, activeId: id }, set);
  },
  setConsent: (consent) => commit({ ...get().library, consent }, set),
  patch: (recipe, reason) => {
    const library = get().library;
    const current = library.weddings.find((w) => w.id === library.activeId);
    if (!current) return;
    const after = withMemory(current, recipe(structuredClone(current)), reason, new Date().toISOString());
    commit({ ...library, weddings: library.weddings.map((w) => (w.id === current.id ? after : w)) }, set);
  },
  patchSilent: (recipe) => {
    const library = get().library;
    const current = library.weddings.find((w) => w.id === library.activeId);
    if (!current) return;
    const after = recipe(structuredClone(current));
    commit({ ...library, weddings: library.weddings.map((w) => (w.id === current.id ? after : w)) }, set);
  },
  applyHypothesis: (hypothesis, reason) => {
    const library = get().library;
    const current = library.weddings.find((w) => w.id === library.activeId);
    if (!current) return;
    const after = withMemory(current, applyHypothesis(current, hypothesis), reason, new Date().toISOString());
    commit({ ...library, weddings: library.weddings.map((w) => (w.id === current.id ? after : w)) }, set);
  },
  addCreation: (creation) => {
    get().patch((w) => ({ ...w, creations: [creation, ...w.creations] }), `Proposition retenue · ${creation.title}`);
  },
  createScenario: (text, id) => {
    const result = genesis(text);
    const base = demoWedding();
    const created = weddingFromScenario(base, result, id);
    created.title = "Nouvelle union";
    const library = get().library;
    commit({ ...library, activeId: created.id, weddings: [created, ...library.weddings] }, set);
  },
  resetDemo: () => {
    const library = get().library;
    const demo = demoWedding();
    const others = library.weddings.filter((w) => w.id !== DEMO_ID);
    const weddings = [demo, ...others];
    commit({ ...library, activeId: DEMO_ID, weddings }, set);
  },
  restore: (raw) => {
    const parsed = parseLibrary(raw);
    if (!parsed.ok) return parsed.error;
    commit({ ...parsed.library, consent: false }, set);
    return null;
  },
}));

export function activeWedding(library: Library): Wedding {
  return library.weddings.find((w) => w.id === library.activeId) ?? library.weddings[0];
}
