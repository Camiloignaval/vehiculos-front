import { alpha, createTheme } from "@mui/material/styles";
import { createContext, useEffect, useMemo, useState } from "react";

const BRAND = {
  primary: "#0F5B6E",
  secondary: "#7A3156",
  success: "#2F6B45",
  warning: "#B8701F",
  error: "#C24545",
  info: "#2D6F9F",
};

const PALETTE = {
  dark: {
    background: { default: "#11161C", paper: "#171E26" },
    text: { primary: "#F4F7FA", secondary: "rgba(244,247,250,0.72)" },
    divider: "rgba(255,255,255,0.08)",
    primary: { main: BRAND.primary },
    secondary: { main: BRAND.secondary },
    success: { main: BRAND.success },
    warning: { main: BRAND.warning },
    error: { main: BRAND.error },
    info: { main: BRAND.info },
  },
  light: {
    background: { default: "#F3F6F8", paper: "#FFFFFF" },
    text: { primary: "#16202A", secondary: "rgba(22,32,42,0.68)" },
    divider: "rgba(15, 23, 42, 0.08)",
    primary: { main: BRAND.primary },
    secondary: { main: BRAND.secondary },
    success: { main: BRAND.success },
    warning: { main: BRAND.warning },
    error: { main: BRAND.error },
    info: { main: BRAND.info },
  },
};

export const ColorModeContext = createContext({
  mode: "dark",
  toggle: () => {},
});

export function useColorMode() {
  const [mode, setMode] = useState(
    () => localStorage.getItem("theme-mode") || "dark"
  );

  useEffect(() => {
    localStorage.setItem("theme-mode", mode);
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  const toggle = () =>
    setMode((prev) => (prev === "light" ? "dark" : "light"));

  const theme = useMemo(() => {
    const colors = mode === "dark" ? PALETTE.dark : PALETTE.light;

    return createTheme({
      palette: {
        mode,
        ...colors,
      },
      shape: { borderRadius: 14 },
      spacing: 8,
      typography: {
        fontFamily:
          '"Plus Jakarta Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
        h4: { fontSize: "1.9rem", fontWeight: 800, letterSpacing: "-0.02em" },
        h5: { fontSize: "1.45rem", fontWeight: 800, letterSpacing: "-0.02em" },
        h6: { fontSize: "1rem", fontWeight: 700, letterSpacing: "-0.01em" },
        subtitle1: { fontSize: "0.96rem", fontWeight: 600 },
        subtitle2: { fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.02em" },
        body1: { fontSize: "0.95rem", lineHeight: 1.55 },
        body2: { fontSize: "0.87rem", lineHeight: 1.5 },
        button: { fontWeight: 700, textTransform: "none", letterSpacing: "0.01em" },
        caption: { fontSize: "0.75rem", lineHeight: 1.45 },
      },
      components: {
        MuiCssBaseline: {
          styleOverrides: {
            body: {
              backgroundImage:
                mode === "dark"
                  ? "radial-gradient(circle at top, rgba(15,91,110,0.18), transparent 26%)"
                  : "radial-gradient(circle at top, rgba(15,91,110,0.08), transparent 24%)",
            },
          },
        },
        MuiAppBar: {
          styleOverrides: {
            root: {
              backdropFilter: "blur(16px)",
              backgroundColor:
                mode === "dark"
                  ? alpha(colors.background.paper, 0.84)
                  : alpha(colors.background.paper, 0.9),
              color: colors.text.primary,
              borderBottom: `1px solid ${colors.divider}`,
              boxShadow: "none",
            },
          },
        },
        MuiDrawer: {
          styleOverrides: {
            paper: {
              backgroundColor:
                mode === "dark" ? "#131A22" : alpha("#FFFFFF", 0.96),
              color: colors.text.primary,
              borderRight: `1px solid ${colors.divider}`,
              backgroundImage: "none",
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              backgroundImage: "none",
              border: `1px solid ${colors.divider}`,
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              backgroundImage: "none",
              border: `1px solid ${colors.divider}`,
              boxShadow:
                mode === "dark"
                  ? "0 10px 24px rgba(0,0,0,0.18)"
                  : "0 10px 28px rgba(15, 23, 42, 0.06)",
            },
          },
        },
        MuiButton: {
          defaultProps: {
            disableElevation: true,
          },
          styleOverrides: {
            root: {
              minHeight: 40,
              borderRadius: 10,
              paddingInline: 16,
            },
            contained: {
              boxShadow: "none",
            },
            outlined: {
              borderColor: colors.divider,
            },
          },
        },
        MuiTextField: {
          defaultProps: {
            size: "small",
          },
        },
        MuiOutlinedInput: {
          styleOverrides: {
            root: {
              borderRadius: 10,
              backgroundColor:
                mode === "dark"
                  ? alpha("#FFFFFF", 0.02)
                  : alpha("#0F172A", 0.015),
            },
            input: {
              paddingTop: 10,
              paddingBottom: 10,
            },
          },
        },
        MuiInputLabel: {
          styleOverrides: {
            root: {
              fontSize: "0.9rem",
            },
          },
        },
        MuiChip: {
          styleOverrides: {
            root: {
              borderRadius: 999,
              fontWeight: 700,
            },
          },
        },
        MuiAlert: {
          styleOverrides: {
            root: {
              borderRadius: 12,
            },
          },
        },
        MuiListItemButton: {
          styleOverrides: {
            root: {
              borderRadius: 12,
              marginInline: 8,
              marginBlock: 3,
            },
          },
        },
        MuiTooltip: {
          styleOverrides: {
            tooltip: {
              borderRadius: 8,
              fontSize: "0.75rem",
            },
          },
        },
      },
    });
  }, [mode]);

  const ctx = useMemo(() => ({ mode, toggle }), [mode]);

  return { theme, ctx };
}
