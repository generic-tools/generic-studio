import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export type StudioId = 'pdf';

type StudioDefinition = {
  id: StudioId;
  name: string;
  icon: string;
  component: LazyExoticComponent<ComponentType>;
};

export const studios: Record<StudioId, StudioDefinition> = {
  pdf: {
    id: 'pdf',
    name: 'PDF Studio',
    icon: 'PDF',
    component: lazy(() => import('./pdf/PdfStudio')),
  },
};
