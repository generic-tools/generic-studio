import { Suspense, useState } from 'react';
import Typography from '@mui/material/Typography';

import { AppShell } from './components/layout/AppShell';
import { studios, type StudioId } from './studios/registry';

export function App() {
  const [activeStudioId, setActiveStudioId] = useState<StudioId>('pdf');
  const activeStudio = studios[activeStudioId];
  const ActiveStudio = activeStudio.component;

  return (
    <AppShell
      activeStudioId={activeStudioId}
      activeStudioName={activeStudio.name}
      onStudioSelect={setActiveStudioId}
    >
      <Suspense
        fallback={
          <Typography
            className="studio-loading"
            variant="body2"
            color="text.secondary"
          >
            Loading studio…
          </Typography>
        }
      >
        <ActiveStudio />
      </Suspense>
    </AppShell>
  );
}
