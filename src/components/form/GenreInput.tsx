"use client";

import { FormControl, FormLabel, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/bookForm";

export default function GenreInput({ control }: { control: Control<PublishFormValues> }) {
  return (
    <Controller
      name="genre"
      control={control}
      render={({ field }) => (
        <FormControl>
          <FormLabel id="genre-label">Genre</FormLabel>
          <RadioGroup {...field} row aria-labelledby="genre-label">
            <FormControlLabel value="boy" control={<Radio />} label="男" />
            <FormControlLabel value="girl" control={<Radio />} label="女" />
            <FormControlLabel value="both" control={<Radio />} label="その他" />
          </RadioGroup>
        </FormControl>
      )}
    />
  );
}
