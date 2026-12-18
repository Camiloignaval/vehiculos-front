import React from "react";
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import DashboardIcon from "@mui/icons-material/SpaceDashboardRounded";
import BuildCircleIcon from "@mui/icons-material/BuildCircleRounded";
import DirectionsCarFilledRoundedIcon from "@mui/icons-material/DirectionsCarFilledRounded";
import { useLocation, useNavigate } from "react-router-dom";
import logoAzul from "../assets/brand/iconAzul-sm.png";
import logoBlanco from "../assets/brand/iconBlanco-sm.png";

export default function SidebarNav({ mobileOpen, onClose, drawerWidth = 272 }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up("md"));

  const items = [
    {
      to: "/dashboard",
      label: "Dashboard",
      caption: "KPIs y métricas",
      icon: <DashboardIcon />,
    },
    {
      to: "/gestion",
      label: "Gestión",
      caption: "Vehículos y gastos",
      icon: <BuildCircleIcon />,
    },
  ];

  const logoSrc = theme.palette.mode === "dark" ? logoBlanco : logoAzul;

  const content = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar
        sx={{
          minHeight: { xs: 68, md: 72 },
          alignItems: "center",
          px: 1.5,
          pb: 0.5,
        }}
      >
        <Box
          sx={{
            width: "100%",
            px: 1,
            py: 0.75,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            gap: 1.25,
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              bgcolor:
                theme.palette.mode === "dark"
                  ? alpha(theme.palette.primary.main, 0.12)
                  : alpha(theme.palette.primary.main, 0.07),
              border: `1px solid ${theme.palette.divider}`,
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={logoSrc}
              alt="Camilo y Diego Asociados"
              sx={{ height: 18, width: 18, objectFit: "contain" }}
            />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={800} noWrap>
              Operación Vehículos
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              Panel interno
            </Typography>
          </Box>
        </Box>
      </Toolbar>

      <Box sx={{ px: 1.5, pb: 0.75 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ px: 1, textTransform: "uppercase", letterSpacing: "0.08em" }}
        >
          Navegación
        </Typography>
      </Box>

      <List sx={{ px: 1, py: 0 }}>
        {items.map((item) => {
          const selected = pathname.startsWith(item.to);

          return (
            <ListItemButton
              key={item.to}
              selected={selected}
              onClick={() => {
                navigate(item.to);
                if (!mdUp) onClose?.();
              }}
              sx={{
                px: 1.5,
                py: 1.1,
                alignItems: "flex-start",
                "&.Mui-selected": {
                  bgcolor:
                    theme.palette.mode === "dark"
                      ? alpha(theme.palette.primary.main, 0.18)
                      : alpha(theme.palette.primary.main, 0.1),
                },
                "&.Mui-selected:hover": {
                  bgcolor:
                    theme.palette.mode === "dark"
                      ? alpha(theme.palette.primary.main, 0.22)
                      : alpha(theme.palette.primary.main, 0.14),
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  mt: 0.2,
                  color: selected ? "primary.main" : "text.secondary",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                secondary={item.caption}
                primaryTypographyProps={{ fontWeight: 700 }}
                secondaryTypographyProps={{ variant: "caption", color: "text.secondary" }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ p: 2 }}>
        <Divider sx={{ mb: 2 }} />
        <Box
          sx={{
            p: 1.5,
            borderRadius: 2.5,
            bgcolor:
              theme.palette.mode === "dark"
                ? alpha("#FFFFFF", 0.03)
                : alpha("#0F172A", 0.025),
            border: `1px solid ${theme.palette.divider}`,
            display: "flex",
            gap: 1.25,
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              bgcolor:
                theme.palette.mode === "dark"
                  ? alpha(theme.palette.primary.main, 0.14)
                  : alpha(theme.palette.primary.main, 0.08),
              color: "primary.main",
            }}
          >
            <DirectionsCarFilledRoundedIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="body2" fontWeight={700}>
              Flujo operativo
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Compra, gasto y cierre de ventas
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        {content}
      </Drawer>

      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        {content}
      </Drawer>
    </>
  );
}
