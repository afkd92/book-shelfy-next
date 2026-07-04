"use client";

import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/publishForm";
import Brightness2Icon from "@mui/icons-material/Brightness2";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";
import RollerSkatingIcon from "@mui/icons-material/RollerSkating";

export default function GenreInput({
  control,
}: {
  control: Control<PublishFormValues>;
}) {
  return (
    <Controller
      name="genre"
      control={control}
      render={({ field }) => (
        <FormControl>
          <FormLabel id="genre-label" color="secondary">
            ジャンル
          </FormLabel>
          <RadioGroup {...field} row aria-labelledby="genre-label">
            <FormControlLabel
              value="boy"
              control={<Radio color="secondary" />}
              label={<RollerSkatingIcon sx={{ color: "#7084c8" }} />}
            />
            <FormControlLabel
              value="girl"
              control={<Radio color="secondary" />}
              label={<LocalFloristIcon sx={{ color: "#d96d8d" }} />}
            />
            <FormControlLabel
              value="both"
              control={<Radio color="secondary" />}
              label={<Brightness2Icon sx={{ color: "#b383d8" }} />}
            />
          </RadioGroup>
        </FormControl>
      )}
    />
  );
}
