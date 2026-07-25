"use client";
import { useSyncExternalStore } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Box, Button, Container } from "@mui/material";
import {
  getPublications,
  getServerPublications,
  subscribePublications,
  updatePublication,
} from "@/lib/publishStorage";
import TitleInput from "@/components/form/TitleInput";
import FuriganaInput from "@/components/form/FuriganaInput";
import PublisherInput from "@/components/form/PublisherInput";
import GenreInput from "@/components/form/GenreInput";
import ReleaseDateInput from "@/components/form/ReleaseDateInput";
import ConfirmFlagInput from "@/components/form/ConfirmFlagInput";
import type { PublishFormValues } from "@/types/publishForm";
import VolumeInput from "@/components/form/VolumeInput";
import PageBadge from "@/components/modules/PageBadge";

export default function EditPublish() {
  const param = useParams<{ id: string }>();
  const targetId = Number(param.id);

  const publicationsData = useSyncExternalStore(
    subscribePublications,
    getPublications,
    getServerPublications,
  );
  const targetPublish = publicationsData.find((item) => item.id === targetId);

  const router = useRouter();
  const { control, handleSubmit, reset } = useForm<PublishFormValues>({
    defaultValues: {
      title: targetPublish?.title,
      furigana: targetPublish?.furigana,
      volume: targetPublish?.volume,
      publisher: targetPublish?.publisher,
      genre: targetPublish?.genre,
      releaseDate: targetPublish?.releaseDate,
      confirmFlag: targetPublish?.confirmFlag,
      completeFlag: targetPublish?.completeFlag,
    },
  });

  const onSubmit = (data: PublishFormValues) => {
    updatePublication({ id: targetId, ...data });
    reset();
    router.push("/list");
  };

  return (
    <main className="py-20 font-sans flex flex-col gap-8">
      <div className="flex justify-center">
        <PageBadge>EDIT COMIC</PageBadge>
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
