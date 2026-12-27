import { useState } from "react";
import { explain, type Claim } from "@/lib/wedding/trust";

export function Why({ item }: { item: Claim }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="why">
      <button type="button" className="inline-action" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        Pourquoi ?
      </button>
      {open && (
        <ul>
          {explain(item).map((line) => (
            <li key={line}>{line}</li>
          ))}
          <li>Qualification : {item.qual}. Périmètre : {item.scope}</li>
        </ul>
      )}
    </div>
  );
}
