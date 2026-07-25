"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Box, Container, Paper, Typography } from "@mui/material";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import CollectionsBookmarkOutlinedIcon from "@mui/icons-material/CollectionsBookmarkOutlined";
import PageBadge from "@/components/modules/PageBadge";
import {
  getPublications,
  getServerPublications,
  subscribePublications,
} from "@/lib/publishStorage";

export default function Home() {
  const publicationsData = useSyncExternalStore(
    subscribePublications,
    getPublications,
    getServerPublications,
  );

  const { ongoingCount, completedCount, totalVolumes } = useMemo(() => {
    let ongoingCount = 0;
    let completedCount = 0;
    let totalVolumes = 0;

    for (const item of publicationsData) {
      if (item.completeFlag) {
        completedCount += 1;
      } else {
        ongoingCount += 1;
      }
      totalVolumes += Number(item.volume) || 0;
    }

    return { ongoingCount, completedCount, totalVolumes };
  }, [publicationsData]);

  const stats = [
    {
      label: "追っかけ中の作品数",
      value: ongoingCount,
      unit: "作品",
      icon: <AutoStoriesOutlinedIcon sx={{ fontSize: 32 }} />,
    },
    {
      label: "完結済みの作品数",
      value: completedCount,
      unit: "作品",
      icon: <CheckCircleOutlinedIcon sx={{ fontSize: 32 }} />,
    },
    {
      label: "全体読了単行本数",
      value: totalVolumes,
      unit: "冊",
      icon: <CollectionsBookmarkOutlinedIcon sx={{ fontSize: 32 }} />,
    },
  ];

  return (
    <main className="font-sans bg-white p-8 flex flex-col gap-8">
      <div className="flex justify-center">
        <PageBadge>LIBRARY STATS</PageBadge>
      </div>

      <Container maxWidth="md">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          {stats.map((stat) => (
            <Paper
              key={stat.label}
              variant="outlined"
              sx={{
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1.5,
                textAlign: "center",
                borderRadius: 4,
                borderColor: "primary.main",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
                "&:hover": {
                  boxShadow: 4,
                  transform: "translateY(-2px)",
                },
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                {stat.icon}
              </Box>

              <Typography
                sx={{ fontSize: 36, fontWeight: 700, color: "secondary.main", lineHeight: 1 }}
              >
                {stat.value}
                <Typography component="span" sx={{ fontSize: 16, fontWeight: 500, ml: 0.5 }}>
                  {stat.unit}
                </Typography>
              </Typography>

              <Typography sx={{ fontSize: 13, fontWeight: 600, color: "text.secondary", letterSpacing: 1 }}>
                {stat.label}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </main>
  );
}