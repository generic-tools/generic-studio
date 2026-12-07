import { createTheme } from '@mui/material/styles';

import { lightPalette } from './palettes/light';

export const appTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
    h3: {
      fontWeight: 680,
      letterSpacing: '-0.045em',
    },
    subtitle1: {
      fontWeight: 650,
    },
    subtitle2: {
      fontWeight: 650,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
  },
});
