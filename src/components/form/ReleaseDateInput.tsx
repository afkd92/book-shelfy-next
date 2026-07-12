"use client";

import { TextField } from "@mui/material";
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";

type WithReleaseDate = {
  releaseDate: string;
};

export default function ReleaseDateInput<T extends FieldValues & WithReleaseDate>({
  control,
}: {
  control: Control<T>;
}) {
  return (
    <Controller
      name={"releaseDate" as Path<T>}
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
