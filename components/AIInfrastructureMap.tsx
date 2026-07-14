"use client";

import { useState } from "react";
import { contextLabel, infrastructureLayers, type InfrastructureCompany } from "@/lib/infrastructure";

function CompanyToken({ company }: { company: InfrastructureCompany }) {
  return (
    <li className={`map-company context-${company.context}`}>
      <div>
        <strong>{company.name}</strong>
        {company.ticker && <span>{company.ticker}</span>}
      </div>
      <p>{company.relationship}</p>
      <span className="context-badge">{contextLabel(company.context)}</span>
    </li>
  );
}

function LayerDetail({ layerId }: { layerId: string }) {
  const layer = infrastructureLayers.find((item) => item.id === layerId) ?? infrastructureLayers[0];
  return (
    <div className="infrastructure-detail">
      <div className="infrastructure-copy">
        <p className="map-index">{String(infrastructureLayers.indexOf(layer) + 1).padStart(2, "0")}</p>
        <h3>{layer.title}</h3>
        <dl>
          <div><dt>What it does</dt><dd>{layer.role}</dd></div>
          <div><dt>Why demand grows</dt><dd>{layer.demand}</dd></div>
          <div><dt>Patel’s point</dt><dd>{layer.patelPoint}</dd></div>
          <div><dt>Main uncertainty</dt><dd>{layer.uncertainty}</dd></div>
        </dl>
      </div>
      <div className="infrastructure-companies">
        <p className="component-label">Companies and context</p>
        <ul>{layer.companies.map((company) => <CompanyToken company={company} key={`${layer.id}-${company.name}`} />)}</ul>
      </div>
    </div>
  );
}

export function AIInfrastructureMap() {
  const [selected, setSelected] = useState(infrastructureLayers[0].id);

  return (
    <figure className="interactive-figure infrastructure-map" aria-labelledby="infrastructure-map-title">
      <figcaption>
        <p className="component-label">Interactive system map</p>
        <h3 id="infrastructure-map-title">From a useful model to a powered data centre</h3>
        <p>Select a layer to see what it does, why demand is changing and where value capture can break down.</p>
      </figcaption>

      <div className="context-key" aria-label="Context key">
        <span className="context-conversation">Mentioned in the conversation</span>
        <span className="context-listed">Related listed company</span>
        <span className="context-context">Additional market context</span>
      </div>

      <div className="infrastructure-desktop">
        <div className="demand-cap"><span>User demand</span><span aria-hidden="true">flows through the system ↓</span></div>
        <div className="layer-tabs" role="tablist" aria-label="AI infrastructure layers">
          {infrastructureLayers.map((layer, index) => (
            <button
              type="button"
              role="tab"
              aria-selected={selected === layer.id}
              aria-controls="infrastructure-layer-panel"
              onClick={() => setSelected(layer.id)}
              key={layer.id}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {layer.shortLabel}
            </button>
          ))}
        </div>
        <div id="infrastructure-layer-panel" role="tabpanel" tabIndex={0}>
          <LayerDetail layerId={selected} />
        </div>
      </div>

      <div className="infrastructure-mobile">
        {infrastructureLayers.map((layer, index) => (
          <details key={layer.id} open={index === 0}>
            <summary><span>{String(index + 1).padStart(2, "0")}</span>{layer.title}</summary>
            <LayerDetail layerId={layer.id} />
          </details>
        ))}
      </div>
      <p className="figure-note">The order is simplified. In practice, these layers interact in both directions.</p>
    </figure>
  );
}
