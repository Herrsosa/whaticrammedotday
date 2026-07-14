import type { ReactNode } from "react";

export function EditorialNote({ children }: { children: ReactNode }) {
  return (
    <aside className="voice-note editorial-note">
      <p className="component-label">Editorial interpretation</p>
      <div>{children}</div>
    </aside>
  );
}
