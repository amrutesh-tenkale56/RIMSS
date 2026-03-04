export interface ContainerLayoutProps {
  children: React.ReactNode;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
  sx?: object;
  offers?: React.ReactNode;
  title?: string;
  error?: string;
  loading?: boolean;
}
