// generate a component that uses Container from MUI to wrap its content.
import React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import { type ContainerLayoutProps } from "./types";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

export const ContainerLayout: React.FC<ContainerLayoutProps> = ({
  children,
  maxWidth = "lg",
  sx,
  offers,
  title,
  loading,
  error,
}) => {
  return (
    <Container
      id="container-layout"
      maxWidth={maxWidth}
      sx={{ mt: 4, mb: 4, px: { xs: 0, sm: 1 }, ...sx }}
    >
      {offers}
      <Typography variant="h5" fontWeight={600} mb={2} mt={4}>
        {title}
      </Typography>
      {children}
      {loading ? (
        <Container
          sx={{
            textAlign: "center",
            py: 4,
            minHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CircularProgress />
          <Typography variant="body2" mt={2}>
            Loading...
          </Typography>
        </Container>
      ) : (
        error && (
          <Container
            sx={{
              textAlign: "center",
              py: 4,
              color: "#888",
              minHeight: "60vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ErrorOutlineIcon sx={{ fontSize: 48, mb: 2, color: "#bbb" }} />
            <Typography variant="body2">{error}</Typography>
          </Container>
        )
      )}
      <br />
    </Container>
  );
};
