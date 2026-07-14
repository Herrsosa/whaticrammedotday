export type TensionRow = {
  argument: string;
  support: string;
  challenge: string;
};

const defaultRows: TensionRow[] = [
  {
    argument: "Efficiency versus total demand",
    support: "SemiAnalysis used more AI after newer models made existing work cheaper and enabled broader tasks.",
    challenge: "Usage may not rise quickly enough to offset lower cost per task.",
  },
  {
    argument: "Commoditisation versus premium quality",
    support: "A stronger model can need fewer attempts, fewer tokens and less human correction on difficult work.",
    challenge: "Model performance may converge, weakening premium pricing.",
  },
  {
    argument: "More accelerators versus wider constraints",
    support: "Larger accelerator fleets pull demand into memory, CPUs, networking, cooling and power.",
    challenge: "Suppliers may add capacity quickly, or lack the pricing power to capture the extra spending.",
  },
  {
    argument: "AI enthusiasm versus actual value",
    support: "Companies are finding more workflows for capable agents and assistants.",
    challenge: "More tokens and data centres do not prove that the resulting work creates revenue or useful savings.",
  },
  {
    argument: "Strong companies versus strong investments",
    support: "A supplier can occupy a critical position in a fast-growing stack.",
    challenge: "Its valuation may already assume exceptional growth and durable margins.",
  },
];

export function TensionTable({ rows = defaultRows }: { rows?: TensionRow[] }) {
  return (
    <div className="tension-table" role="table" aria-label="Arguments, supporting evidence and challenges">
      <div className="tension-table-head" role="row">
        <span role="columnheader">The argument</span>
        <span role="columnheader">What supports it</span>
        <span role="columnheader">What could challenge it</span>
      </div>
      {rows.map((row, index) => (
        <div className="tension-table-row" role="row" key={`${row.argument}-${index}`}>
          <div role="cell" data-label="The argument">{row.argument}</div>
          <div role="cell" data-label="What supports it">{row.support}</div>
          <div role="cell" data-label="What could challenge it">{row.challenge}</div>
        </div>
      ))}
    </div>
  );
}
