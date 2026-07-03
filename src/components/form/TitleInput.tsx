"use client";

import { TextField } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/bookForm";

export default function TitleInput({ control }: { control: Control<PublishFormValues> }) {
  return (
    <Controller
      name="title"
      control={control}
      render={({ field }) => (
        <TextField {...field} fullWidth id="filled-basic" size="small" label="Title" variant="filled" />
      )}
    />
  );
}
