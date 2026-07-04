"use client";
import {
  getPublications,
  getServerPublications,
  subscribePublications,
} from "@/lib/publishStorage";
import { formatDate } from "@/utils/formatDate";
import { useSyncExternalStore } from "react";
import {
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Button,
  Box,
} from "@mui/material";
import UpdateIcon from "@mui/icons-material/Update";
import EditIcon from "@mui/icons-material/Edit";
import Brightness2Icon from "@mui/icons-material/Brightness2";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";
import RollerSkatingIcon from "@mui/icons-material/RollerSkating";
import { GenreType } from "@/types/publishForm";

export default function Home() {
  const publicationsData = useSyncExternalStore(
    subscribePublications,
    getPublications,
    getServerPublications,
  );

  const completePublish = (title: string) => {
    console.log(title + ": 完結！");
  };

  const updatePublishing = (title: string) => {
    console.log(title + "の発売日を更新");
  };

  const editPublication = (title: string) => {
    console.log(title + "を編集");
  };

  return (
    <main className="font-sans bg-white p-8 flex flex-col items-center">
      <Typography
        component="h2"
        sx={{
          paddingInline: 4,
          fontSize: 14,
          fontWeight: 600,
          border: 1,
          borderRadius: 6,
          letterSpacing: 2,
        }}
        color="accent"
        gutterBottom
      >
        COMIC LIST
      </Typography>

      <TableContainer component={Paper} sx={{ boxShadow: 0 }}>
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
            {publicationsData.map((item, index) => (
              <TableRow key={item.title}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{GenreIcon(item.genre)}</TableCell>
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
                      onClick={() => updatePublishing(item.title)}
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
                    onClick={() => completePublish(item.title)}
                  >
                    完結！
                  </Button>
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    color="secondary"
                    onClick={() => editPublication(item.title)}
                  >
                    <EditIcon fontSize="small" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </main>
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
