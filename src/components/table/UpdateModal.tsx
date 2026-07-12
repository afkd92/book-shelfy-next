"use client";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ReleaseDateInput from "@/components/form/ReleaseDateInput";
import ConfirmFlagInput from "@/components/form/ConfirmFlagInput";
import type { PublishData, UpdateFormValue } from "@/types/publishForm";

type Props = {
  item: PublishData;
  updatePublishing: (targetId: number, data: UpdateFormValue) => void;
  closeModal: () => void;
};

export default function UpdateModal({
  item,
  updatePublishing,
  closeModal,
}: Props) {
  const { control, handleSubmit, reset } = useForm<UpdateFormValue>({
    defaultValues: {
      releaseDate: item.releaseDate,
      confirmFlag: item.confirmFlag,
    },
  });

  const onSubmit = (data: UpdateFormValue) => {
    updatePublishing(item.id, data);
    reset();
    closeModal();
  };

  return (
    <Dialog open onClose={closeModal} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        {item.title} の発売日を更新
        <IconButton onClick={closeModal} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <DialogContent
          sx={{ pt: 1, display: "flex", flexDirection: "column", gap: 2 }}
        >
          <ReleaseDateInput control={control} />
          <ConfirmFlagInput control={control} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeModal} color="secondary">
            キャンセル
          </Button>
          <Button type="submit" variant="contained" color="secondary">
            更新する
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
