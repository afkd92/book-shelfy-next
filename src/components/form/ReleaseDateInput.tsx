"use client";

import { TextField } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/publishForm";

export default function ReleaseDateInput({ control }: { control: Control<PublishFormValues> }) {
  return (
    <Controller
      name="releaseDate"
      control={control}
      render={({ field }) => (
        <TextField
          {...field}
          id="release-date"
          label="発売日"
          type="date"
          size="small"
          variant="filled"
          color="secondary"
          slotProps={{ inputLabel: { shrink: true } }}
        />
      )}
    />
  );
}
