import Chip, { type ChipProps } from '@mui/material/Chip';

export type AppChipVariant = 'neutral' | 'success';

type AppChipProps = Omit<ChipProps, 'color' | 'variant'> & {
  variant?: AppChipVariant;
};

export function AppChip({ variant = 'neutral', ...props }: AppChipProps) {
  return (
    <Chip
      {...props}
      color={variant === 'success' ? 'success' : 'default'}
      variant="filled"
    />
  );
}
