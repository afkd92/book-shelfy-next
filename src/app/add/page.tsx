"use client";

import { Box, Button, Container } from "@mui/material";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import TitleInput from "@/components/form/TitleInput";
import PublisherInput from "@/components/form/PublisherInput";
import GenreInput from "@/components/form/GenreInput";
import ReleaseDateInput from "@/components/form/ReleaseDateInput";
import ConfirmFlagInput from "@/components/form/ConfirmFlagInput";
import type { PublishFormValues } from "@/types/bookForm";
import { addPublications } from "@/lib/bookStorage";

export default function Home() {
  const router = useRouter();
  const { control, handleSubmit, reset } = useForm<PublishFormValues>({
    defaultValues: {
      title: "",
      publisher: "",
      genre: "",
      releaseDate: "",
      confirmFlag: false,
    },
  });

  const onSubmit = (data: PublishFormValues) => {
    addPublications(data);
    reset();
    router.push("/");
  };

  return (
    <main className="py-20 font-sans font-black">
      <Container maxWidth="sm">
        <Box
          component="form"
          className="flex flex-col gap-8"
          onSubmit={handleSubmit(onSubmit)}
        >
          <TitleInput control={control} />
          <PublisherInput control={control} />
          <GenreInput control={control} />
          <ReleaseDateInput control={control} />
          <ConfirmFlagInput control={control} />

          {/* TODO: 完結フラグは未反映 */}
          <Button type="button" sx={{ width: 200 }}>
            完結した！
          </Button>

          <Button type="submit" variant="contained" sx={{ width: 200 }}>
            登録
          </Button>
        </Box>
      </Container>
    </main>
  );
}
