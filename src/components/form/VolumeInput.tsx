"use client";

import { TextField } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/publishForm";

export default function VolumeInput({
  control,
}: {
  control: Control<PublishFormValues>;
}) {
  return (
    <Controller
      name="volume"
      control={control}
      render={({ field }) => (
        <TextField
          {...field}
          type="number"
          fullWidth
          id="filled-basic"
          size="small"
          label="巻数"
          variant="filled"
          color="secondary"
        />
      )}
    />
  );
}
