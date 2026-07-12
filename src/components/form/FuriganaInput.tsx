"use client";

import { TextField } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/publishForm";

export default function FuriganaInput({
  control,
}: {
  control: Control<PublishFormValues>;
}) {
  return (
    <Controller
      name="furigana"
      control={control}
      render={({ field }) => (
        <TextField
          {...field}
          fullWidth
          id="furigana"
          size="small"
          label="ふりがな"
          variant="filled"
          color="secondary"
        />
      )}
    />
  );
}