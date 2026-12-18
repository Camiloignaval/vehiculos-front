import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import EastOutlinedIcon from "@mui/icons-material/EastOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Auth } from "../api.js";
import { useNavigate } from "react-router-dom";
import logoBlanco from "../assets/brand/iconBlanco-sm.png";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2200&q=90";

const COLORS = {
  page: "#050B11",
  panel: "#0B131B",
  surface: "#101923",
  surfaceSoft: "#131E29",
  input: "#081018",
  inputHover: "#0A131C",
  border: "rgba(255,255,255,0.09)",
  borderStrong: "rgba(255,255,255,0.14)",
  text: "#F4F7FA",
  textSoft: "#CBD5DD",
  muted: "#8794A1",
  muted2: "#6F7D89",
  accent: "#14B8E6",
  accent2: "#2AC4EC",
};

const FEATURE_ITEMS = [
  {
    icon: <DirectionsCarOutlinedIcon sx={{ fontSize: 18 }} />,
    title: "Gestión completa",
    description: "Compra, gasto y cierre en un solo lugar.",
  },
  {
    icon: <ShieldOutlinedIcon sx={{ fontSize: 18 }} />,
    title: "Datos seguros",
    description: "Acceso interno protegido y auditado.",
  },
  {
    icon: <ShowChartOutlinedIcon sx={{ fontSize: 18 }} />,
    title: "Visión en tiempo real",
    description: "Información actualizada para mejores decisiones.",
  },
];

const autofillFix = {
  WebkitTextFillColor: `${COLORS.text} !important`,
  caretColor: COLORS.text,
  WebkitBoxShadow: `0 0 0 1000px ${COLORS.input} inset !important`,
  boxShadow: `0 0 0 1000px ${COLORS.input} inset !important`,
  borderRadius: "inherit",
  transition: "background-color 9999s ease-out 0s",
};

const textFieldSx = {
  "& .MuiInputLabel-root": {
    color: COLORS.muted,
    fontSize: "0.79rem",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#B9F0FD",
  },
  "& .MuiOutlinedInput-root": {
    minHeight: 54,
    borderRadius: "13px",
    backgroundColor: COLORS.input,
    color: COLORS.text,
    transition:
      "box-shadow 160ms ease, border-color 160ms ease, background-color 160ms ease",
    "& fieldset": {
      borderColor: COLORS.borderStrong,
    },
    "&:hover": {
      backgroundColor: COLORS.inputHover,
    },
    "&:hover fieldset": {
      borderColor: "rgba(20,184,230,0.34)",
    },
    "&.Mui-focused": {
      backgroundColor: COLORS.input,
      boxShadow: "0 0 0 3px rgba(20,184,230,0.08)",
    },
    "&.Mui-focused fieldset": {
      borderColor: COLORS.accent,
      borderWidth: "1px",
    },
    "& input:-webkit-autofill": autofillFix,
    "& input:-webkit-autofill:hover": autofillFix,
    "& input:-webkit-autofill:focus": autofillFix,
    "& input:-webkit-autofill:active": autofillFix,
  },
  "& .MuiInputBase-input": {
    color: COLORS.text,
    fontSize: "0.92rem",
    fontWeight: 550,
    py: 1.5,
  },
};

function BrandLockup() {
  return (
    <Stack direction="row" spacing={1.2} alignItems="center">
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: "12px",
          display: "grid",
          placeItems: "center",
          border: "1px solid rgba(255,255,255,0.14)",
          background: "rgba(3,8,13,0.42)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.14)",
        }}
      >
        <Box
          component="img"
          src={logoBlanco}
          alt="Camilo y Diego Asociados"
          sx={{ width: 23, height: 23, objectFit: "contain" }}
        />
      </Box>

      <Box>
        <Typography
          sx={{
            color: COLORS.text,
            fontSize: "0.72rem",
            fontWeight: 800,
            letterSpacing: "0.14em",
            lineHeight: 1.15,
            textTransform: "uppercase",
          }}
        >
          Camilo y Diego
        </Typography>

        <Typography
          sx={{
            color: COLORS.accent,
            fontSize: "0.66rem",
            fontWeight: 800,
            letterSpacing: "0.21em",
            lineHeight: 1.2,
            textTransform: "uppercase",
          }}
        >
          Asociados
        </Typography>
      </Box>
    </Stack>
  );
}

function HeroFeature({ icon, title, description }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Box
          sx={{
            width: 31,
            height: 31,
            flex: "0 0 31px",
            borderRadius: "10px",
            display: "grid",
            placeItems: "center",
            color: "#BFF2FF",
            border: "1px solid rgba(255,255,255,0.13)",
            backgroundColor: "rgba(255,255,255,0.045)",
          }}
        >
          {icon}
        </Box>

        <Typography
          sx={{
            color: COLORS.text,
            fontSize: "0.82rem",
            fontWeight: 750,
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>
      </Stack>

      <Typography
        sx={{
          mt: 0.9,
          color: "rgba(224,232,238,0.66)",
          fontSize: "0.73rem",
          lineHeight: 1.5,
          maxWidth: 180,
        }}
      >
        {description}
      </Typography>
    </Box>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState(() => localStorage.getItem("remembered-user") || "");
  const [remember, setRemember] = useState(() => !!localStorage.getItem("remembered-user"));
  const [showHelp, setShowHelp] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const { token } = await Auth.login({ username, password });
      localStorage.setItem("token", token);
      if (remember) localStorage.setItem("remembered-user", username.trim());
      else localStorage.removeItem("remembered-user");
      navigate("/dashboard");
    } catch (error) {
      setErr(error?.response?.data?.error || "Credenciales invalidas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        width: "100%",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: "56% 44%" },
        backgroundColor: COLORS.page,
        overflowX: "hidden",
      }}
    >
      {/* HERO DESKTOP */}
      <Box
        sx={{
          position: "relative",
          display: { xs: "none", lg: "flex" },
          minHeight: "100dvh",
          flexDirection: "column",
          justifyContent: "space-between",
          px: { lg: 4.5, xl: 6.5 },
          py: { lg: 4.5, xl: 5.5 },
          color: COLORS.text,
          overflow: "hidden",
          backgroundImage: `
            linear-gradient(180deg, rgba(2,7,11,0.08) 0%, rgba(2,7,11,0.16) 24%, rgba(2,7,11,0.48) 55%, rgba(2,7,11,0.90) 84%, rgba(2,7,11,0.98) 100%),
            linear-gradient(90deg, rgba(2,7,11,0.20) 0%, rgba(2,7,11,0.02) 54%, rgba(2,7,11,0.24) 100%),
            url(${HERO_IMAGE})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center 52%",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 14% 13%, rgba(20,184,230,0.12), transparent 28%)",
            pointerEvents: "none",
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <BrandLockup />
        </Box>

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: 690,
            pb: { lg: 0.5, xl: 1.25 },
          }}
        >
          <Stack spacing={2.1}>
            <Typography
              sx={{
                color: COLORS.accent,
                fontSize: "0.7rem",
                fontWeight: 850,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              Sistema de control vehicular
            </Typography>

            <Typography
              sx={{
                color: COLORS.text,
                fontSize: {
                  lg: "clamp(2.65rem, 3.1vw, 3.5rem)",
                  xl: "clamp(3.1rem, 3.45vw, 3.95rem)",
                },
                fontWeight: 850,
                lineHeight: 1.01,
                letterSpacing: "-0.047em",
                maxWidth: 650,
                textShadow: "0 8px 30px rgba(0,0,0,0.22)",
              }}
            >
              Control claro para compra, gasto y cierre de{" "}
              <Box component="span" sx={{ color: COLORS.accent }}>
                cada vehículo.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "rgba(237,243,247,0.78)",
                fontSize: { lg: "0.91rem", xl: "0.96rem" },
                lineHeight: 1.7,
                maxWidth: 500,
              }}
            >
              Sigue la operación comercial con una interfaz más ordenada y
              enfocada en velocidad de uso.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: { lg: 2.2, xl: 3 },
                pt: 2.2,
                mt: 0.4,
                borderTop: "1px solid rgba(255,255,255,0.09)",
              }}
            >
              {FEATURE_ITEMS.map((item) => (
                <HeroFeature key={item.title} {...item} />
              ))}
            </Box>

            <Typography
              sx={{
                pt: 0.3,
                color: "rgba(244,247,250,0.43)",
                fontSize: "0.69rem",
              }}
            >
              © 2026 Camilo y Diego Asociados. Todos los derechos reservados.
            </Typography>
          </Stack>
        </Box>
      </Box>

      {/* LOGIN PANEL */}
      <Box
        sx={{
          position: "relative",
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, sm: 3.5, lg: 5, xl: 7 },
          py: {
            xs: "max(20px, env(safe-area-inset-top))",
            sm: 3,
            lg: 4,
          },
          background: {
            xs: `
              radial-gradient(circle at 50% -10%, rgba(20,184,230,0.12), transparent 36%),
              linear-gradient(180deg, #061018 0%, #08111A 100%)
            `,
            lg: `
              radial-gradient(circle at 50% 45%, rgba(20,184,230,0.055), transparent 29%),
              linear-gradient(180deg, #0B131B 0%, #0E1720 100%)
            `,
          },
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            opacity: { xs: 0.18, lg: 0.11 },
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: { xs: 340, lg: 520 },
            height: { xs: 340, lg: 520 },
            borderRadius: "50%",
            background: "rgba(20,184,230,0.035)",
            filter: "blur(54px)",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: { xs: 420, sm: 450, lg: 480 },
          }}
        >
          <Box
            sx={{
              width: "100%",
              borderRadius: { xs: "24px", sm: "28px" },
              border: `1px solid ${COLORS.borderStrong}`,
              background:
                "linear-gradient(180deg, rgba(17,27,37,0.985) 0%, rgba(14,23,32,0.985) 100%)",
              boxShadow:
                "0 28px 80px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.012) inset",
              px: { xs: 2.4, sm: 3.4, lg: 4 },
              py: { xs: 2.6, sm: 3.2, lg: 3.8 },
            }}
          >
            <Stack spacing={{ xs: 2.15, sm: 2.45, lg: 2.7 }}>
              <Stack alignItems="center" spacing={1.25}>
                <Box
                  sx={{
                    width: { xs: 64, sm: 68, lg: 72 },
                    height: { xs: 64, sm: 68, lg: 72 },
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    color: "#DDF7FF",
                    border: "1px solid rgba(20,184,230,0.54)",
                    background:
                      "radial-gradient(circle at 50% 22%, rgba(20,184,230,0.24), rgba(7,14,21,0.98) 72%)",
                    boxShadow:
                      "0 0 0 7px rgba(20,184,230,0.04), 0 12px 28px rgba(0,0,0,0.18)",
                  }}
                >
                  <DirectionsCarOutlinedIcon
                    sx={{ fontSize: { xs: 24, lg: 26 } }}
                  />
                </Box>

                <Typography
                  sx={{
                    color: COLORS.accent,
                    fontSize: "0.69rem",
                    fontWeight: 850,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  Acceso interno
                </Typography>

                <Typography
                  component="h1"
                  sx={{
                    color: COLORS.text,
                    fontSize: {
                      xs: "1.75rem",
                      sm: "1.95rem",
                      lg: "2.08rem",
                    },
                    fontWeight: 850,
                    lineHeight: 1.08,
                    letterSpacing: "-0.038em",
                    textAlign: "center",
                    maxWidth: 390,
                  }}
                >
                  Inicia sesión en el sistema
                </Typography>

                <Typography
                  sx={{
                    color: COLORS.muted,
                    fontSize: { xs: "0.82rem", sm: "0.87rem" },
                    lineHeight: 1.55,
                    textAlign: "center",
                    maxWidth: 320,
                  }}
                >
                  Ingresa tus credenciales para continuar con el panel de
                  operación.
                </Typography>
              </Stack>

              <Box component="form" onSubmit={onSubmit} noValidate>
                <Stack spacing={1.65}>
                  <TextField
                    label="Usuario"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    fullWidth
                    autoFocus
                    autoComplete="username"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutlineOutlinedIcon
                            sx={{
                              color: "rgba(244,247,250,0.48)",
                              fontSize: 20,
                            }}
                          />
                        </InputAdornment>
                      ),
                    }}
                    sx={textFieldSx}
                  />

                  <TextField
                    label="Contraseña"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    fullWidth
                    autoComplete="current-password"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlinedIcon
                            sx={{
                              color: "rgba(244,247,250,0.48)",
                              fontSize: 20,
                            }}
                          />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <Box
                            component="button"
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                              showPassword
                                ? "Ocultar contraseña"
                                : "Mostrar contraseña"
                            }
                            sx={{
                              width: 32,
                              height: 32,
                              display: "grid",
                              placeItems: "center",
                              p: 0,
                              border: 0,
                              borderRadius: "8px",
                              background: "transparent",
                              color: "rgba(244,247,250,0.5)",
                              cursor: "pointer",
                              "&:hover": {
                                color: COLORS.text,
                                backgroundColor: "rgba(255,255,255,0.04)",
                              },
                              "&:focus-visible": {
                                outline: `2px solid ${COLORS.accent}`,
                                outlineOffset: 2,
                              },
                            }}
                          >
                            {showPassword ? (
                              <VisibilityOffOutlinedIcon
                                sx={{ fontSize: 19 }}
                              />
                            ) : (
                              <VisibilityOutlinedIcon sx={{ fontSize: 19 }} />
                            )}
                          </Box>
                        </InputAdornment>
                      ),
                    }}
                    sx={textFieldSx}
                  />

                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={1}
                    sx={{ minWidth: 0, pt: 0.1 }}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          size="small"
                          checked={remember}
                          onChange={(e) => setRemember(e.target.checked)}
                          sx={{
                            color: "rgba(255,255,255,0.42)",
                            p: 0.45,
                            mr: 0.6,
                            "&.Mui-checked": { color: COLORS.accent },
                          }}
                        />
                      }
                      label={
                        <Typography
                          sx={{
                            color: COLORS.muted,
                            fontSize: { xs: "0.74rem", sm: "0.79rem" },
                            whiteSpace: "nowrap",
                          }}
                        >
                          Recordar usuario
                        </Typography>
                      }
                      sx={{ m: 0, minWidth: 0 }}
                    />

                    <Link
                      component="button"
                      type="button"
                      onClick={() => setShowHelp((v) => !v)}
                      underline="hover"
                      sx={{
                        color: COLORS.accent,
                        fontSize: { xs: "0.73rem", sm: "0.79rem" },
                        fontWeight: 650,
                        textAlign: "right",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ¿Olvidaste tu contraseña?
                    </Link>
                  </Stack>

                  {showHelp ? (
                    <Alert severity="info" variant="outlined" onClose={() => setShowHelp(false)}>
                      Pide a un administrador que restablezca tu contraseña.
                    </Alert>
                  ) : null}

                  {err ? (
                    <Alert
                      severity="error"
                      sx={{
                        py: 0.55,
                        backgroundColor: alpha("#C24545", 0.12),
                        color: "#FDE7E7",
                        border: "1px solid rgba(194,69,69,0.28)",
                        "& .MuiAlert-message": {
                          fontSize: "0.8rem",
                        },
                      }}
                    >
                      {err}
                    </Alert>
                  ) : null}

                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    endIcon={<EastOutlinedIcon sx={{ fontSize: 18 }} />}
                    sx={{
                      minHeight: 52,
                      borderRadius: "13px",
                      mt: 0.2,
                      fontSize: "0.93rem",
                      fontWeight: 800,
                      textTransform: "none",
                      color: COLORS.text,
                      background:
                        "linear-gradient(135deg, #10A7D7 0%, #1BB7E4 56%, #149BC6 100%)",
                      boxShadow: "0 12px 26px rgba(20,184,230,0.15)",
                      transition:
                        "transform 160ms ease, box-shadow 160ms ease, filter 160ms ease",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #15B0DE 0%, #25C0E9 56%, #16A7D3 100%)",
                        boxShadow: "0 15px 30px rgba(20,184,230,0.21)",
                        transform: "translateY(-1px)",
                      },
                      "&.Mui-disabled": {
                        color: "rgba(244,247,250,0.62)",
                        background: "rgba(20,184,230,0.28)",
                      },
                      "@media (prefers-reduced-motion: reduce)": {
                        transition: "none",
                        "&:hover": {
                          transform: "none",
                        },
                      },
                    }}
                  >
                    {loading ? "Ingresando..." : "Ingresar"}
                  </Button>
                </Stack>
              </Box>

              <Stack spacing={1.15}>
                <Stack direction="row" spacing={1.1} alignItems="center">
                  <Box sx={{ flex: 1, height: 1, bgcolor: COLORS.border }} />
                  <Typography
                    sx={{
                      color: COLORS.muted,
                      fontSize: "0.61rem",
                      fontWeight: 800,
                      letterSpacing: "0.13em",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Acceso restringido
                  </Typography>
                  <Box sx={{ flex: 1, height: 1, bgcolor: COLORS.border }} />
                </Stack>

                <Stack
                  direction="row"
                  spacing={1.1}
                  alignItems="flex-start"
                  sx={{
                    borderRadius: "14px",
                    border: `1px solid ${COLORS.border}`,
                    backgroundColor: "rgba(255,255,255,0.025)",
                    px: 1.5,
                    py: 1.35,
                  }}
                >
                  <LockOutlinedIcon
                    sx={{
                      color: COLORS.accent,
                      fontSize: 17,
                      mt: "2px",
                      flex: "0 0 auto",
                    }}
                  />
                  <Typography
                    sx={{
                      color: COLORS.muted,
                      fontSize: "0.75rem",
                      lineHeight: 1.5,
                    }}
                  >
                    Esta área es exclusiva para usuarios autorizados. Todas las
                    actividades son registradas.
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
