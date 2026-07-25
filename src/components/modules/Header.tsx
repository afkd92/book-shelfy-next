"use client";
import Image from "next/image";
import { AppBar, Grid, Toolbar, Link, Typography } from "@mui/material";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import logo from "../../../public/shelfy_logo.png";

export default function Header() {
  return (
    <AppBar component="header" position="sticky" color="primary" elevation={4}>
      <Toolbar>
        <Grid
          container
          direction="row"
          sx={{
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link
            href="/"
            color="inherit"
            sx={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Image
              src={logo.src}
              alt="ロゴ"
              width={logo.width}
              height={logo.height}
              loading="eager"
              className="h-11 w-auto"
            />
          </Link>

          <Grid
            container
            direction="row"
            sx={{
              gap: 4,
              alignItems: "center",
            }}
          >
            <Link
              href="/"
              color="secondary"
              sx={{
                textDecoration: "none",
                "&:hover .MuiTypography-root": { color: "#fff" },
              }}
            >
              <Typography>calender</Typography>
            </Link>
            <Link
              href="/list"
              color="secondary"
              sx={{
                textDecoration: "none",
                "&:hover .MuiTypography-root": { color: "#fff" },
              }}
            >
              <Typography>list</Typography>
            </Link>
            <Link
              href="/memory"
              color="secondary"
              sx={{
                textDecoration: "none",
                "&:hover .MuiTypography-root": { color: "#fff" },
              }}
            >
              <Typography>memory</Typography>
            </Link>
            <Link
              href="/add"
              color="inherit"
              sx={{
                "&:hover .MuiSvgIcon-root": { color: "#fff" },
              }}
            >
              <AddCircleOutlinedIcon fontSize="large" />
            </Link>
          </Grid>
        </Grid>
      </Toolbar>
    </AppBar>
  );
}
