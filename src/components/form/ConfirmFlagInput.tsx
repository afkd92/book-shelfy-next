"use client";

import { FormControlLabel, Switch } from "@mui/material";
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";

type WithConfirmFlag = {
  confirmFlag: boolean;
};

export default function ConfirmFlagInput<T extends FieldValues & WithConfirmFlag>({
  control,
}: {
  control: Control<T>;
}) {
  return (
    <Controller
      name={"confirmFlag" as Path<T>}
      control={control}
      render={({ field: { value, onChange, ...field } }) => (
        <FormControlLabel
          control={
            <Switch
              {...field}
              checked={!!value}
              color="secondary"
              onChange={(e) => onChange(e.target.checked)}
            />
          }
          label="確認済み"
        />
      )}
    />
  );
}
