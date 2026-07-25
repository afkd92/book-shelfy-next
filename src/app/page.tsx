"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  getPublications,
  getServerPublications,
  subscribePublications,
} from "@/lib/publishStorage";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  Grid,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import PageBadge from "@/components/modules/PageBadge";
import type { PublishData } from "@/types/publishForm";

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function Home() {
  const publicationsData = useSyncExternalStore(
    subscribePublications,
    getPublications,
    getServerPublications,
  );

  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [selectedPublication, setSelectedPublication] =
    useState<PublishData | null>(null);

  const publicationsByDate = useMemo(() => {
    const map = new Map<string, PublishData[]>();
    for (const item of publicationsData) {
      if (!item.releaseDate) continue;
      const items = map.get(item.releaseDate) ?? [];
      items.push(item);
      map.set(item.releaseDate, items);
    }
    return map;
  }, [publicationsData]);

  const calendarDates = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const startOffset = new Date(year, month, 1).getDay();
    const gridStart = new Date(year, month, 1 - startOffset);

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);
      return date;
    });
  }, [viewDate]);

  const todayKey = toDateKey(new Date());
  const monthLabel = `${viewDate.getFullYear()}年${viewDate.getMonth() + 1}月`;

  return (
    <main className="font-sans bg-white p-8 flex flex-col gap-4">
      <div className="flex justify-center">
        <PageBadge>RELEASE CALENDAR</PageBadge>
      </div>

      <div className="flex items-center justify-center gap-4">
        <IconButton
          onClick={() =>
            setViewDate(
              (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
            )
          }
        >
          <ChevronLeftIcon />
        </IconButton>
        <Typography variant="h6" sx={{ minWidth: 140, textAlign: "center" }}>
          {monthLabel}
        </Typography>
        <IconButton
          onClick={() =>
            setViewDate(
              (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
            )
          }
        >
          <ChevronRightIcon />
        </IconButton>
      </div>

      <Box
        sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 1 }}
      >
        {WEEKDAYS.map((weekday) => (
          <Typography
            key={weekday}
            align="center"
            sx={{ fontSize: 12, fontWeight: 600, color: "text.secondary" }}
          >
            {weekday}
          </Typography>
        ))}

        {calendarDates.map((date) => {
          const dateKey = toDateKey(date);
          const publications = publicationsByDate.get(dateKey) ?? [];
          const isCurrentMonth = date.getMonth() === viewDate.getMonth();
          const isToday = dateKey === todayKey;

          return (
            <Paper
              key={dateKey}
              variant="outlined"
              sx={{
                minWidth: 0,
                minHeight: 96,
                p: 0.5,
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
                backgroundColor: isCurrentMonth ? "#fff" : "#f5f5f5",
                borderColor: isToday ? "secondary.main" : undefined,
                borderWidth: isToday ? 2 : 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: isToday ? 700 : 400,
                  color: isCurrentMonth ? "text.primary" : "text.disabled",
                }}
              >
                {date.getDate()}
              </Typography>

              {publications.map((publication) => (
                <Typography
                  key={publication.id}
                  title={publication.title}
                  onClick={() => setSelectedPublication(publication)}
                  sx={{
                    minWidth: 0,
                    fontSize: 11,
                    cursor: "pointer",
                    backgroundColor: publication.confirmFlag
                      ? "secondary.main"
                      : "over.main",
                    color: "#fff",
                    borderRadius: 1,
                    px: 0.5,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {publication.title}
                </Typography>
              ))}
            </Paper>
          );
        })}
      </Box>

      {selectedPublication && (
        <Dialog
          open
          onClose={() => setSelectedPublication(null)}
          fullWidth
          maxWidth="sm"
          slotProps={{
            paper: { sx: { paddingBlock: "36px", paddingInline: 4 } },
          }}
        >
          <DialogContent
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Grid
              container
              sx={{
                gap: 2,
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Typography>{selectedPublication.title}</Typography>
              {selectedPublication.volume && (
                <Typography>{selectedPublication.volume}巻</Typography>
              )}
            </Grid>

            <Button
              type="button"
              onClick={() => setSelectedPublication(null)}
              variant="outlined"
              sx={{ width: "fit-content", marginInline: "auto" }}
            >
              閉じる
            </Button>
          </DialogContent>
        </Dialog>
      )}
    </main>
  );
}
