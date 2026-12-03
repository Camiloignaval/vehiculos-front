import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { alpha } from "@mui/material/styles";
import { Box, Card, CardContent, Stack, Tooltip, Typography } from "@mui/material";

export default function KpiCard({
  title,
  value,
  subtitle = null,
  helperText = null,
  icon = null,
  color = "#22c55e",
  valueColor = "text.primary",
  emphasis = false,
}) {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        position: "relative",
        overflow: "hidden",
        transition: "transform .15s ease, box-shadow .15s ease",
        "&:hover": { transform: "translateY(-2px)" },
        ...(emphasis && {
          background: (t) =>
            `linear-gradient(135deg, ${alpha(color, t.palette.mode === "dark" ? 0.16 : 0.08)}, transparent 60%)`,
        }),
      }}
    >
      <CardContent sx={{ p: { xs: 1.75, sm: 2.25 }, "&:last-child": { pb: { xs: 1.75, sm: 2.25 } } }}>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          {icon ? (
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: { xs: "none", sm: "grid" },
                placeItems: "center",
                flexShrink: 0,
                color,
                bgcolor: alpha(color, 0.14),
                "& svg": { fontSize: 22 },
              }}
            >
              {icon}
            </Box>
          ) : null}

          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <Typography variant="body2" color="text.secondary" fontWeight={700} noWrap sx={{ fontSize: { xs: "0.8rem", sm: "0.87rem" } }}>
                {title}
              </Typography>
              {helperText ? (
                <Tooltip title={helperText} arrow placement="top">
                  <InfoOutlinedIcon sx={{ fontSize: 15, color: "text.disabled", cursor: "help" }} />
                </Tooltip>
              ) : null}
            </Stack>

            <Typography
              variant={emphasis ? "h5" : "h6"}
              color={valueColor}
              sx={{
                fontWeight: 800,
                mt: 0.25,
                fontVariantNumeric: "tabular-nums",
                fontSize: emphasis ? { xs: "1.2rem", sm: "1.45rem" } : { xs: "1.05rem", sm: "1.2rem" },
                overflowWrap: "anywhere",
              }}
            >
              {value}
            </Typography>

            {subtitle ? (
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
                {subtitle}
              </Typography>
            ) : null}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
