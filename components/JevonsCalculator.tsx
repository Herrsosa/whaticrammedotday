"use client";

import { useMemo, useState } from "react";

const BASE_COST = 10;
const BASE_TASKS = 1;
const BASE_SPEND = BASE_COST * BASE_TASKS;

function pounds(value: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function JevonsCalculator() {
  const [costDecline, setCostDecline] = useState(80);
  const [usageMultiple, setUsageMultiple] = useState(10);

  const result = useMemo(() => {
    const newCost = BASE_COST * (1 - costDecline / 100);
    const newSpend = newCost * usageMultiple;
    const change = ((newSpend / BASE_SPEND) - 1) * 100;
    return { newCost, newSpend, change };
  }, [costDecline, usageMultiple]);

  const changeLabel = `${result.change > 0 ? "+" : ""}${Math.round(result.change)}%`;
  const interpretation = result.change > 0
    ? `Even though the cost per task fell by ${costDecline}%, total spending ${Math.round(result.change) === 100 ? "doubled" : "rose"} because usage increased ${usageMultiple}-fold.`
    : result.change < 0
      ? "Efficiency reduced total spending because usage did not rise fast enough."
      : "Total spending stayed level because the increase in usage exactly offset the lower cost per task.";

  return (
    <figure className="interactive-figure jevons-calculator" aria-labelledby="jevons-calculator-title">
      <figcaption>
        <p className="component-label">Interactive explainer</p>
        <h3 id="jevons-calculator-title">When efficiency increases demand</h3>
        <p>Adjust the assumptions to see when cheaper AI lowers total spending—and when it expands it.</p>
      </figcaption>

      <div className="calculator-controls">
        <label>
          <span>Fall in cost per AI task</span>
          <output>{costDecline}%</output>
          <input
            type="range"
            aria-label="Fall in cost per AI task"
            min="0"
            max="95"
            step="5"
            value={costDecline}
            onChange={(event) => setCostDecline(Number(event.target.value))}
          />
          <span className="range-scale" aria-hidden="true"><span>0%</span><span>95%</span></span>
        </label>
        <label>
          <span>Increase in the number of tasks</span>
          <output>{usageMultiple}×</output>
          <input
            type="range"
            aria-label="Increase in the number of tasks"
            min="1"
            max="50"
            step="1"
            value={usageMultiple}
            onChange={(event) => setUsageMultiple(Number(event.target.value))}
          />
          <span className="range-scale" aria-hidden="true"><span>1×</span><span>50×</span></span>
        </label>
      </div>

      <div className="calculator-results" aria-live="polite">
        <div className="result-column">
          <p>Before</p>
          <dl>
            <div><dt>Cost per task</dt><dd>{pounds(BASE_COST)}</dd></div>
            <div><dt>Task volume</dt><dd>{BASE_TASKS}</dd></div>
            <div><dt>Total spending</dt><dd>{pounds(BASE_SPEND)}</dd></div>
          </dl>
        </div>
        <div className="result-arrow" aria-hidden="true">→</div>
        <div className="result-column result-column-after">
          <p>After</p>
          <dl>
            <div><dt>Cost per task</dt><dd>{pounds(result.newCost)}</dd></div>
            <div><dt>Task volume</dt><dd>{usageMultiple}</dd></div>
            <div><dt>Total spending</dt><dd>{pounds(result.newSpend)}</dd></div>
          </dl>
        </div>
        <div className={`spending-change ${result.change < 0 ? "is-down" : ""}`}>
          <span>Change in total spending</span>
          <strong>{changeLabel}</strong>
        </div>
      </div>

      <p className="calculator-interpretation">{interpretation}</p>
      <p className="figure-note">An educational illustration, not a market forecast.</p>
    </figure>
  );
}
