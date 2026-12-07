import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

import { AppButton } from '../ui/AppButton';
import { studios, type StudioId } from '../../studios/registry';

type AppShellProps = {
  activeStudioId: StudioId;
  activeStudioName: string;
  children: ReactNode;
  onStudioSelect: (studioId: StudioId) => void;
};

export function AppShell({
  activeStudioId,
  activeStudioName,
  children,
  onStudioSelect,
}: AppShellProps) {
  return (
    <Box className="app-shell">
      <Box
        component="aside"
        className="sidebar"
        sx={{ bgcolor: 'secondary.main', color: 'secondary.contrastText' }}
      >
        <Box className="brand">
          <Box
            className="brand-mark"
            aria-hidden="true"
            sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}
          >
            G
          </Box>
          <Typography className="brand-name" variant="subtitle2">
            Generic Studio
          </Typography>
        </Box>

        <Box component="nav" aria-label="Studios">
          <Typography
            className="sidebar-label"
            component="p"
            variant="overline"
            sx={{ color: 'grey.400' }}
          >
            Your studios
          </Typography>
          <Box className="studio-list">
            {Object.values(studios).map((studio) => {
              const isActive = studio.id === activeStudioId;

              return (
                <AppButton
                  key={studio.id}
                  className="studio-link"
                  variant="text"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onStudioSelect(studio.id)}
                  sx={{
                    color: isActive ? 'common.white' : 'grey.300',
                    bgcolor: isActive ? 'secondary.light' : 'transparent',
                    '&:hover': {
                      color: 'common.white',
                      bgcolor: 'secondary.light',
                    },
                  }}
                >
                  <Box
                    className="studio-icon"
                    aria-hidden="true"
                    sx={{
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                      color: 'common.white',
                    }}
                  >
                    {studio.icon}
                  </Box>
                  <span className="studio-name">{studio.name}</span>
                </AppButton>
              );
            })}
          </Box>
        </Box>

        <Typography
          className="sidebar-footer"
          variant="caption"
          sx={{ color: 'grey.400' }}
        >
          More studios can be added as independent modules.
        </Typography>
      </Box>

      <Box component="main" className="main-area">
        <Box
          component="header"
          className="topbar"
          sx={{ borderColor: 'divider', bgcolor: 'background.paper' }}
        >
          <Typography className="breadcrumb" component="div" variant="body2">
            <span>Studios</span>
            <span aria-hidden="true">/</span>
            <Box
              component="strong"
              sx={{ color: 'text.primary', fontWeight: 600 }}
            >
              {activeStudioName}
            </Box>
          </Typography>
          <Typography
            className="local-badge"
            component="span"
            variant="caption"
            sx={{ color: 'text.secondary' }}
          >
            <Box
              component="span"
              className="local-badge-dot"
              aria-hidden="true"
              sx={{ bgcolor: 'success.main' }}
            />
            Files stay on your device
          </Typography>
        </Box>
        {children}
      </Box>
    </Box>
  );
}
