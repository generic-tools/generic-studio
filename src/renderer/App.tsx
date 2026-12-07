import { Suspense, useState } from 'react';

import { studios, type StudioId } from './studios/registry';

export function App() {
  const [activeStudioId, setActiveStudioId] = useState<StudioId>('pdf');
  const activeStudio = studios[activeStudioId];
  const ActiveStudio = activeStudio.component;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            G
          </div>
          <span className="brand-name">Generic Studio</span>
        </div>

        <nav aria-label="Studios">
          <p className="sidebar-label">Your studios</p>
          <div className="studio-list">
            {Object.values(studios).map((studio) => (
              <button
                key={studio.id}
                className="studio-link"
                type="button"
                aria-current={studio.id === activeStudioId ? 'page' : undefined}
                onClick={() => setActiveStudioId(studio.id)}
              >
                <span className="studio-icon" aria-hidden="true">
                  {studio.icon}
                </span>
                <span className="studio-name">{studio.name}</span>
              </button>
            ))}
          </div>
        </nav>

        <div className="sidebar-footer">
          More studios can be added as independent modules.
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Studios <span aria-hidden="true">/</span>{' '}
            <strong>{activeStudio.name}</strong>
          </div>
          <span className="local-badge">Files stay on your device</span>
        </header>

        <Suspense
          fallback={<div className="studio-loading">Loading studio…</div>}
        >
          <ActiveStudio />
        </Suspense>
      </main>
    </div>
  );
}
