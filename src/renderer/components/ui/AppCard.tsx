import Card, { type CardProps } from '@mui/material/Card';

export type AppCardVariant = 'outlined' | 'elevated';

type AppCardProps = Omit<CardProps, 'variant'> & {
  variant?: AppCardVariant;
};

export function AppCard({ variant = 'outlined', ...props }: AppCardProps) {
  return (
    <Card
      {...props}
      variant={variant === 'outlined' ? 'outlined' : 'elevation'}
      elevation={variant === 'elevated' ? 1 : undefined}
    />
  );
}
