import React from "react";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { type AccordionProps } from "./types";

export const Accordion: React.FC<AccordionProps> = ({
  header,
  panel,
  accordionState,
  onToggle,
}) => {
  return (
    <MuiAccordion expanded={accordionState} onChange={onToggle}>
      <MuiAccordionSummary expandIcon={<ExpandMoreIcon />}>
        {header}
      </MuiAccordionSummary>
      <MuiAccordionDetails>{panel}</MuiAccordionDetails>
    </MuiAccordion>
  );
};
