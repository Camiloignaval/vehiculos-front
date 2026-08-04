import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { alpha, useTheme } from "@mui/material/styles";
import {
  Box,
  Card,
  CardContent,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

export default function KpiCard({
  title,
  value,
  subtitle = null,
  helperText = null,
  spark = null,
  color = "#22c55e",
  valueColor = "text.primary",
}) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          insetInline: 0,
          top: 0,
          height: 3,
          bgcolor: color,
        }}
      />

      <CardContent sx={{ p: 2.25, height: "100%" }}>
        <Stack spacing={1.25} sx={{ height: "100%" }}>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Typography variant="body2" color="text.secondary" fontWeight={700}>
              {title}
            </Typography>
            {helperText ? (
              <Tooltip title={helperText} arrow placement="top">
                <InfoOutlinedIcon
                  sx={{ fontSize: 15, color: "text.disabled", cursor: "help" }}
                />
              </Tooltip>
            ) : null}
          </Stack>

          {subtitle ? (
            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          ) : null}

          <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5, minHeight: 46 }}>
            <Typography variant="h5" color={valueColor} sx={{ fontWeight: 800 }}>
              {value}
            </Typography>
            {spark}
          </Box>

          <Box
            sx={{
              mt: "auto",
              p: 1,
              borderRadius: 2,
              bgcolor:
                theme.palette.mode === "dark"
                  ? alpha(color, 0.08)
                  : alpha(color, 0.06),
            }}
          >
            <Box
              sx={{
                height: 6,
                borderRadius: 999,
                bgcolor: alpha(color, 0.18),
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  bgcolor: color,
                  borderRadius: 999,
                }}
              />
            </Box>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
