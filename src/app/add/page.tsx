"use client";

import { Box, Button, Container } from "@mui/material";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import TitleInput from "@/components/form/TitleInput";
import FuriganaInput from "@/components/form/FuriganaInput";
import PublisherInput from "@/components/form/PublisherInput";
import GenreInput from "@/components/form/GenreInput";
import ReleaseDateInput from "@/components/form/ReleaseDateInput";
import ConfirmFlagInput from "@/components/form/ConfirmFlagInput";
import type { PublishFormValues } from "@/types/publishForm";
import { addPublications } from "@/lib/publishStorage";
import VolumeInput from "@/components/form/VolumeInput";
import PageBadge from "@/components/modules/PageBadge";

export default function Home() {
  const router = useRouter();
  const { control, handleSubmit, reset } = useForm<PublishFormValues>({
    defaultValues: {
      title: "",
      furigana: "",
      volume: "",
      publisher: "",
      genre: "boy",
      releaseDate: "",
      confirmFlag: false,
      completeFlag: false,
    },
  });

  const onSubmit = (data: PublishFormValues) => {
    addPublications(data);
    reset();
    router.push("/list");
  };

  return (
    <main className="py-20 font-sans flex flex-col gap-8">
      <div className="flex justify-center">
        <PageBadge>ADD COMIC</PageBadge>
      </div>

      <Container maxWidth="sm">
        <Box
          component="form"
          className="flex flex-col gap-8"
          onSubmit={handleSubmit(onSubmit)}
        >
          <TitleInput control={control} />
          <FuriganaInput control={control} />
          <VolumeInput control={control} />
          <PublisherInput control={control} />
          <GenreInput control={control} />
          <ReleaseDateInput control={control} />
          <ConfirmFlagInput control={control} />

          <Button type="submit" variant="contained" sx={{ width: 200 }}>
            登録
          </Button>
        </Box>
      </Container>
    </main>
  );
}
