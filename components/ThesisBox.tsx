import type { ReactNode } from "react";

export function ThesisBox({ children }: { children: ReactNode }) {
  return (
    <aside className="thesis-box">
      <p className="component-label">Central argument</p>
      <div>{children}</div>
    </aside>
  );
}
