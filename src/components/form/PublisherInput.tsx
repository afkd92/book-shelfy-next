"use client";

import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { PublishFormValues } from "@/types/publishForm";

export default function PublisherInput({
  control,
}: {
  control: Control<PublishFormValues>;
}) {
  return (
    <Controller
      name="publisher"
      control={control}
      render={({ field }) => (
        <FormControl sx={{ minWidth: 300 }} size="small">
          <InputLabel id="publisher-name" color="secondary">
            出版社
          </InputLabel>
          <Select
            {...field}
            labelId="publisher-name"
            id="publisher"
            label="出版社"
            color="secondary"
          >
            <MenuItem value="集英社">集英社</MenuItem>
            <MenuItem value="講談社">講談社</MenuItem>
            <MenuItem value="小学館">小学館</MenuItem>
            <MenuItem value="KADOKAWA">KADOKAWA</MenuItem>
            <MenuItem value="KADOKAWA">スクウェア・エニックス</MenuItem>
            <MenuItem value="KADOKAWA">白泉社</MenuItem>
            <MenuItem value="KADOKAWA">秋田書店</MenuItem>
            <MenuItem value="KADOKAWA">双葉社</MenuItem>
            <MenuItem value="KADOKAWA">一迅社</MenuItem>
            <MenuItem value="KADOKAWA">祥伝社</MenuItem>
            <MenuItem value="KADOKAWA">新書館</MenuItem>
            <MenuItem value="KADOKAWA">TOブックス</MenuItem>
            <MenuItem value="KADOKAWA">ジュリアンパブリッシング</MenuItem>
            <MenuItem value="KADOKAWA">アルファポリス</MenuItem>
            <MenuItem value="KADOKAWA">フロンティアワークス</MenuItem>
            <MenuItem value="KADOKAWA">フレックスコミック</MenuItem>
            <MenuItem value="KADOKAWA">コンパス</MenuItem>
          </Select>
        </FormControl>
      )}
    />
  );
}
