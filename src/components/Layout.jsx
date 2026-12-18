import React, { useContext, useMemo, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeIcon from "@mui/icons-material/LightModeOutlined";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import { useNavigate, Outlet } from "react-router-dom";
import { alpha, useTheme } from "@mui/material/styles";
import { ColorModeContext } from "../theme.js";
import SidebarNav from "./SidebarNav.jsx";
import iconAzul from "../assets/brand/iconAzul-sm.png";
import iconBlanco from "../assets/brand/iconBlanco-sm.png";
import { usePwaInstall } from "../hooks/usePwaInstall.js";

const drawerWidth = 272;

export default function Layout() {
  const { mode, toggle } = useContext(ColorModeContext);
  const navigate = useNavigate();
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { canInstall, isInstalled, install, installHint } = usePwaInstall();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);
  const navLogoSrc = mode === "dark" ? iconBlanco : iconAzul;
  const username = useMemo(() => {
    try {
      const payload = localStorage.getItem("token")?.split(".")[1];
      if (!payload) return "";
      const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
      return JSON.parse(json).username || "";
    } catch {
      return "";
    }
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <AppBar position="fixed" elevation={0} sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
        <Toolbar sx={{ gap: 1.5, minHeight: { xs: 68, md: 72 } }}>
          <IconButton
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { xs: "inline-flex", md: "none" } }}
            color="inherit"
          >
            <MenuIcon />
          </IconButton>

          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                display: { xs: "none", sm: "grid" },
                placeItems: "center",
                bgcolor:
                  theme.palette.mode === "dark"
                    ? alpha(theme.palette.primary.main, 0.18)
                    : alpha(theme.palette.primary.main, 0.08),
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Box
                component="img"
                src={navLogoSrc}
                alt="Camilo y Diego Asociados"
                sx={{ height: 22, width: 22, objectFit: "contain" }}
              />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" fontWeight={800} noWrap>
                Operación Vehículos
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                noWrap
                sx={{ display: { xs: "none", sm: "block" } }}
              >
                Panel interno de seguimiento comercial
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ flexGrow: 1 }} />

          <Stack direction="row" spacing={0.5} alignItems="center">
            {!isInstalled && canInstall ? (
              <Tooltip title={installHint}>
                <Button
                  variant="outlined"
                  color="inherit"
                  startIcon={<DownloadRoundedIcon />}
                  onClick={install}
                  sx={{
                    display: { xs: "none", sm: "inline-flex" },
                    borderColor: theme.palette.divider,
                    color: "text.primary",
                  }}
                >
                  Instalar app
                </Button>
              </Tooltip>
            ) : null}

            {!isInstalled && canInstall ? (
              <Tooltip title={installHint}>
                <IconButton
                  color="inherit"
                  onClick={install}
                  sx={{ display: { xs: "inline-flex", sm: "none" } }}
                >
                  <DownloadRoundedIcon />
                </IconButton>
              </Tooltip>
            ) : null}

            <Tooltip title={mode === "light" ? "Modo oscuro" : "Modo claro"}>
              <IconButton color="inherit" onClick={toggle}>
                {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Cerrar sesión">
              <IconButton color="inherit" onClick={logout}>
                <LogoutIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title={username ? `Sesión: ${username}` : "Sesión activa"}>
              <Avatar
                sx={{
                  ml: 0.5,
                  width: 34,
                  height: 34,
                  bgcolor: "primary.main",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {(username || "U").charAt(0).toUpperCase()}
              </Avatar>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      <SidebarNav
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        drawerWidth={drawerWidth}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          width: "100%",
          ml: { xs: 0, md: `${drawerWidth}px` },
          px: { xs: 2, sm: 2.5, md: 3.5 },
          pb: { xs: 3, md: 4 },
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 68, md: 72 } }} />
        <Box
          sx={{
            maxWidth: 1600,
            width: "100%",
            mx: "auto",
            pt: { xs: 2, md: 3 },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
