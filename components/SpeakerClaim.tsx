import type { ReactNode } from "react";

export function SpeakerClaim({ children, label = "Patel’s claim" }: { children: ReactNode; label?: string }) {
  return (
    <aside className="voice-note speaker-claim">
      <p className="component-label">{label}</p>
      <div>{children}</div>
    </aside>
  );
}
