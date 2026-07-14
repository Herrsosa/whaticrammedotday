"use client";

import { useState } from "react";
import { companyExplorerGroups, contextLabel, infrastructureLayers } from "@/lib/infrastructure";

export function CompanyExplorer() {
  const [activeGroup, setActiveGroup] = useState<string>(companyExplorerGroups[0].id);
  const group = companyExplorerGroups.find((item) => item.id === activeGroup) ?? companyExplorerGroups[0];
  const layers = infrastructureLayers.filter((layer) => (group.layerIds as readonly string[]).includes(layer.id));
  const companies = layers.flatMap((layer) => layer.companies.map((company) => ({ company, layer })));

  return (
    <section className="interactive-figure company-explorer" aria-labelledby="company-explorer-title">
      <div className="company-explorer-heading">
        <p className="component-label">Explore the stack</p>
        <h3 id="company-explorer-title">Companies connected to the discussion</h3>
        <p>Episode mentions are separated from related listed companies and added market context.</p>
      </div>

      <div className="company-tabs" role="tablist" aria-label="Company infrastructure categories">
        {companyExplorerGroups.map((item) => (
          <button
            type="button"
            role="tab"
            aria-selected={group.id === item.id}
            aria-controls="company-explorer-panel"
            onClick={() => setActiveGroup(item.id)}
            key={item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="company-card-grid" id="company-explorer-panel" role="tabpanel" tabIndex={0}>
        {companies.map(({ company, layer }) => (
          <article className={`company-card context-${company.context}`} key={`${layer.id}-${company.name}`}>
            <div className="company-card-topline">
              <p>{layer.title}</p>
              {company.ticker && <span>{company.ticker}</span>}
            </div>
            <h4>{company.name}</h4>
            <p>{company.relationship}</p>
            <div className="company-card-footer">
              <span className="context-badge">{contextLabel(company.context)}</span>
              {company.marketUrl && (
                <a href={company.marketUrl} target="_blank" rel="noreferrer">
                  See market details <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
