import { useState } from 'react';

// Props:
//   product = { breadcrumb, title, intro, tabs: [{ id, label, sections: [{ heading?, highlight?, items: [] }] }] }
export default function LoanProductPage({ product }) {
  const [activeId, setActiveId] = useState(product.tabs[0].id);
  const active = product.tabs.find((t) => t.id === activeId) || product.tabs[0];

  return (
    <div className="lp-page">
      <div className="container">
        <p className="lp-breadcrumb">{product.breadcrumb}</p>
        <h1 className="lp-title">{product.title}</h1>
        <p className="lp-intro">{product.intro}</p>

        <div className="lp-tabs" role="tablist">
          {product.tabs.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={tab.id === active.id}
              aria-controls={`panel-${tab.id}`}
              className={`lp-tab ${tab.id === active.id ? 'active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="lp-panel" role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`}>
          {active.sections.map((section, i) => (
            <section key={i} className="lp-section">
              {section.heading && (
                <h2 className={`lp-heading ${section.highlight ? 'highlight' : ''}`}>{section.heading}</h2>
              )}
              <ul>
                {section.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}