import { AccordionSection } from "./enums";

export interface CheckoutAccordionState {
  openAccordion: AccordionSection;
  setOpenAccordion: (section: AccordionSection) => void;
}
