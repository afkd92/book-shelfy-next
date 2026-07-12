"use client";
import Image from "next/image";
import { AppBar, Grid, Toolbar, Link } from "@mui/material";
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
              className="h-11 w-auto"
            />
          </Link>

          <Link href="/add" color="inherit">
            <AddCircleOutlinedIcon fontSize="large" />
          </Link>
        </Grid>
      </Toolbar>
    </AppBar>
  );
}
