"use client";

import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/bookForm";

export default function PublisherInput({ control }: { control: Control<PublishFormValues> }) {
  return (
    <Controller
      name="publisher"
      control={control}
      render={({ field }) => (
        <FormControl sx={{ minWidth: 300 }} size="small">
          <InputLabel id="publisher-name">publisher</InputLabel>
          <Select {...field} labelId="publisher-name" id="publisher" label="publisher">
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value="集英社">集英社</MenuItem>
            <MenuItem value="講談社">講談社</MenuItem>
            <MenuItem value="小学館">小学館</MenuItem>
            <MenuItem value="KADOKAWA">KADOKAWA</MenuItem>
          </Select>
        </FormControl>
      )}
    />
  );
}
