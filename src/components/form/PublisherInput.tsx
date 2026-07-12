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
            <MenuItem value="スクエニ">スクウェア・エニックス</MenuItem>
            <MenuItem value="白泉社">白泉社</MenuItem>
            <MenuItem value="秋田書店">秋田書店</MenuItem>
            <MenuItem value="双葉社">双葉社</MenuItem>
            <MenuItem value="新潮社">新潮社</MenuItem>
            <MenuItem value="一迅社">一迅社</MenuItem>
            <MenuItem value="祥伝社">祥伝社</MenuItem>
            <MenuItem value="新書館">新書館</MenuItem>
            <MenuItem value="TOブックス">TOブックス</MenuItem>
            <MenuItem value="ジュリアンパブリッシング">ジュリアンパブリッシング</MenuItem>
            <MenuItem value="アルファポリス">アルファポリス</MenuItem>
            <MenuItem value="フロンティアワークス">フロンティアワークス</MenuItem>
            <MenuItem value="フレックスコミック">フレックスコミック</MenuItem>
            <MenuItem value="コンパス">コンパス</MenuItem>
          </Select>
        </FormControl>
      )}
    />
  );
}
