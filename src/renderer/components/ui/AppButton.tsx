import Button, { type ButtonProps } from '@mui/material/Button';

export type AppButtonVariant = 'primary' | 'outlined' | 'text';

type AppButtonProps = Omit<ButtonProps, 'variant'> & {
  variant?: AppButtonVariant;
};

const muiVariants: Record<AppButtonVariant, ButtonProps['variant']> = {
  primary: 'contained',
  outlined: 'outlined',
  text: 'text',
};

export function AppButton({ variant = 'text', ...props }: AppButtonProps) {
  return <Button {...props} variant={muiVariants[variant]} />;
}
