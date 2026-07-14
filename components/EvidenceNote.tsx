import type { ReactNode } from "react";

export function EvidenceNote({ children, label = "Evidence note" }: { children: ReactNode; label?: string }) {
  return (
    <aside className="voice-note evidence-note">
      <p className="component-label">{label}</p>
      <div>{children}</div>
    </aside>
  );
}
