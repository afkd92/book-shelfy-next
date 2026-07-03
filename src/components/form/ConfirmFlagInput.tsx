"use client";

import { FormControlLabel, Switch } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/bookForm";

export default function ConfirmFlagInput({
  control,
}: {
  control: Control<PublishFormValues>;
}) {
  return (
    <Controller
      name="confirmFlag"
      control={control}
      render={({ field: { value, onChange, ...field } }) => (
        <FormControlLabel
          control={
            <Switch
              {...field}
              checked={value}
              onChange={(e) => onChange(e.target.checked)}
            />
          }
          label="確認済み"
        />
      )}
    />
  );
}
