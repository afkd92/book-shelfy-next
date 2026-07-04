"use client";

import { AppBar, Box, Grid, Toolbar, Typography, Link } from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";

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
            <MenuBookIcon sx={{ mr: 1 }} />
            <Typography variant="h5" component="h1">
              shelfy
            </Typography>
          </Link>

          <Link href="/add" color="inherit">
            <AddCircleOutlinedIcon fontSize="large" />
          </Link>
        </Grid>
      </Toolbar>
    </AppBar>
  );
}
