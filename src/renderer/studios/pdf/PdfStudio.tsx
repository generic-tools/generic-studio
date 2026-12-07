import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { AppCard } from '../../components/ui/AppCard';
import { AppChip } from '../../components/ui/AppChip';

const tools = [
  {
    name: 'Merge PDFs',
    description: 'Combine multiple PDF documents into one file.',
  },
  {
    name: 'Split PDF',
    description: 'Separate pages or page ranges into new documents.',
  },
];

export default function PdfStudio() {
  return (
    <Box component="section" className="content" aria-labelledby="studio-title">
      <Typography
        className="eyebrow"
        component="p"
        variant="overline"
        color="primary.main"
      >
        Your workspace
      </Typography>
      <Typography className="page-title" variant="h3" id="studio-title">
        PDF Studio
      </Typography>
      <Typography
        className="page-description"
        variant="body2"
        color="text.secondary"
      >
        A focused home for everyday PDF tasks. Tools are being built as
        independent features within this Studio.
      </Typography>

      <Box className="section-heading">
        <Typography component="h2" variant="subtitle1">
          PDF tools
        </Typography>
        <Typography component="span" variant="caption" color="text.secondary">
          Getting started
        </Typography>
      </Box>

      <Box className="tool-grid">
        {tools.map((tool) => (
          <AppCard
            className="tool-card"
            component="article"
            key={tool.name}
            variant="outlined"
          >
            <Box className="tool-card-header">
              <Typography component="h3" variant="subtitle2">
                {tool.name}
              </Typography>
              <AppChip label="Coming soon" size="small" variant="neutral" />
            </Box>
            <Typography variant="body2" color="text.secondary">
              {tool.description}
            </Typography>
          </AppCard>
        ))}
      </Box>
    </Box>
  );
}
