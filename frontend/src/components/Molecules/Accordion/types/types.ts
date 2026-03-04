export interface AccordionProps {
  header: React.ReactNode;
  panel: React.ReactNode;
  accordionState: boolean;
  onToggle?: () => void;
}
