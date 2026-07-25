"use client";

import { Typography } from "@mui/material";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function PageBadge({ children }: Props) {
  return (
    <Typography
      component="h2"
      sx={{
        paddingInline: 4,
        fontSize: 14,
        fontWeight: 600,
        border: 1,
        borderRadius: 6,
        letterSpacing: 2,
      }}
      color="accent"
    >
      {children}
    </Typography>
  );
}