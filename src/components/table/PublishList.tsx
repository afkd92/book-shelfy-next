"use client";
import { PublishData, UpdateFormValue } from "@/types/publishForm";
import { formatDate } from "@/utils/formatDate";
import {
  Typography,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Button,
  Box,
} from "@mui/material";
import UpdateIcon from "@mui/icons-material/Update";
import EditIcon from "@mui/icons-material/Edit";
import Brightness2Icon from "@mui/icons-material/Brightness2";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";
import RollerSkatingIcon from "@mui/icons-material/RollerSkating";
import { GenreType } from "@/types/publishForm";
import { useState } from "react";
import UpdateModal from "./UpdateModal";
import Link from "next/link";
import { updateComplete } from "@/lib/publishStorage";

type Props = {
  publishData: PublishData[];
  updatePublishing: (targetId: number, data: UpdateFormValue) => void;
};

export default function PublishList({ publishData, updatePublishing }: Props) {
  const [updateModalItem, setUpdateModalItem] = useState<PublishData | null>(
    null,
  );

  return (
    <>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              no
            </TableCell>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              ジャンル
            </TableCell>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              出版社
            </TableCell>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              タイトル
            </TableCell>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              巻数
            </TableCell>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              発売日
            </TableCell>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              完結フラグ
            </TableCell>
            <TableCell
              sx={{ fontSize: 12, fontWeight: 600, borderBottom: "none" }}
            >
              編集
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {publishData.map((item, index) => (
            <TableRow
              key={item.title}
              sx={{ backgroundColor: item.completeFlag ? "#aaa" : "#fff" }}
            >
              <TableCell>{index + 1}</TableCell>
              <TableCell>{GenreIcon(item.genre)}</TableCell>
              <TableCell>{item.publisher}</TableCell>
              <TableCell>{item.title}</TableCell>
              <TableCell>{item.volume}</TableCell>
              <TableCell>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: item.confirmFlag ? 900 : 400,
                    }}
                  >
                    {formatDate(item.releaseDate)}
                  </Typography>
                  <Button
                    type="button"
                    color="secondary"
                    onClick={() => setUpdateModalItem(item)}
                  >
                    <UpdateIcon fontSize="small" />
                  </Button>
                </Box>
              </TableCell>
              <TableCell>
                <Button
                  type="button"
                  variant={"outlined"}
                  color="secondary"
                  onClick={() => updateComplete(item.id, !item.completeFlag)}
                >
                  完結！
                </Button>
              </TableCell>
              <TableCell>
                <Link href={`/edit/${item.id}`} color="secondary">
                  <EditIcon fontSize="small" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {updateModalItem && (
        <UpdateModal
          item={updateModalItem}
          updatePublishing={updatePublishing}
          closeModal={() => setUpdateModalItem(null)}
        />
      )}
    </>
  );
}

const GenreIcon = (genre: GenreType) => {
  switch (genre) {
    case "boy":
      return <RollerSkatingIcon sx={{ color: "#7084c8" }} />;
    case "both":
      return <Brightness2Icon sx={{ color: "#b383d8" }} />;
    case "girl":
      return <LocalFloristIcon sx={{ color: "#d96d8d" }} />;
  }
};
