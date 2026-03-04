import React from "react";
import { placeholderImage } from "@/lib";
import type { ImageComponentProps } from "./types";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Image from "next/image";
import styles from "./ImageComponent.module.scss";

export const ImageComponent: React.FC<ImageComponentProps> = ({
  src,
  alt,
  width,
  height,
  style,
  className,
  onClick,
}) => {
  const [loaded, setLoaded] = React.useState(false);
  const [error, setError] = React.useState(false);

  return (
    <Box
      sx={{
        width: width || "100%",
        height: height || 180,
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
      className={className}
      onClick={onClick}
    >
      {!loaded && !error && (
        <Skeleton
          variant="rectangular"
          width="100%"
          height="100%"
          animation="wave"
          sx={{ position: "absolute", top: 0, left: 0, zIndex: 1 }}
        />
      )}
      <Image
        src={error ? placeholderImage : src}
        alt={alt || "Product image"}
        width={typeof width === "number" ? width : 300}
        height={typeof height === "number" ? height : 180}
        className={`${styles["image-component"]} ${loaded ? styles.loaded : ""}`}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
        draggable={false}
        priority={false}
        loading="lazy"
      />
    </Box>
  );
};
