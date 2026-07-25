"use client";
import { useSyncExternalStore } from "react";
import {
  getPublications,
  getServerPublications,
  subscribePublications,
  updateRelease,
} from "@/lib/publishStorage";
import {
  getListViewPreference,
  getServerListViewPreference,
  setListViewPreference,
  subscribeListViewPreference,
} from "@/lib/listViewStorage";
import PublishList from "@/components/table/PublishList";
import { Typography, TableContainer, Paper, Button } from "@mui/material";
import type { PublishData } from "@/types/publishForm";

function getReleaseSortRank(item: PublishData): number {
  if (item.completeFlag) return 2;
  if (!item.releaseDate) return 1;
  return 0;
}

export default function Home() {
  const publicationsData = useSyncExternalStore(
    subscribePublications,
    getPublications,
    getServerPublications,
  );

  const { sort, confirmOnly } = useSyncExternalStore(
    subscribeListViewPreference,
    getListViewPreference,
    getServerListViewPreference,
  );

  const filteredPublications = confirmOnly
    ? publicationsData.filter((item) => item.confirmFlag)
    : publicationsData;

  const viewPublications =
    sort === "release"
      ? [...filteredPublications].sort((a, b) => {
          const rankDiff = getReleaseSortRank(a) - getReleaseSortRank(b);
          if (rankDiff !== 0) return rankDiff;
          if (getReleaseSortRank(a) !== 0) return 0;
          return (
            new Date(a.releaseDate).getTime() -
            new Date(b.releaseDate).getTime()
          );
        })
      : [...filteredPublications].sort((a, b) =>
          (a.furigana ?? "").localeCompare(b.furigana ?? "", "ja"),
        );

  return (
    <main className="font-sans bg-white p-8 flex flex-col gap-4">
      <div className="flex items-center justify-between">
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

        <nav className="flex gap-6 items-center">
          <Button
            type="button"
            variant={sort === "title" ? "contained" : "outlined"}
            onClick={() => setListViewPreference({ sort: "title" })}
          >
            タイトル順
          </Button>

          <Button
            type="button"
            variant={sort === "release" ? "contained" : "outlined"}
            onClick={() => setListViewPreference({ sort: "release" })}
          >
            発売日順
          </Button>

          <Button
            type="button"
            variant={confirmOnly ? "contained" : "outlined"}
            onClick={() => setListViewPreference({ confirmOnly: !confirmOnly })}
          >
            確定のみ
          </Button>
        </nav>
      </div>

      <TableContainer component={Paper} sx={{ boxShadow: 0 }}>
        <PublishList
          publishData={viewPublications}
          updatePublishing={updateRelease}
        />
      </TableContainer>
    </main>
  );
}
