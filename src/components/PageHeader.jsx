import { Box, Chip, Stack, Typography } from "@mui/material";

export default function PageHeader({
  eyebrow,
  title,
  description,
  actions = null,
  chip = null,
}) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      alignItems={{ xs: "flex-start", md: "flex-start" }}
      justifyContent="space-between"
      sx={{ mb: 3 }}
    >
      <Box sx={{ minWidth: 0 }}>
        {eyebrow ? (
          <Typography
            variant="subtitle2"
            color="primary.main"
            sx={{ mb: 0.75, textTransform: "uppercase" }}
          >
            {eyebrow}
          </Typography>
        ) : null}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          alignItems={{ xs: "flex-start", sm: "center" }}
          sx={{ mb: description ? 0.75 : 0 }}
        >
          <Typography variant="h5">{title}</Typography>
          {chip ? <Chip size="small" label={chip} color="primary" variant="outlined" /> : null}
        </Stack>
        {description ? (
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 760 }}>
            {description}
          </Typography>
        ) : null}
      </Box>
      {actions ? (
        <Box sx={{ width: { xs: "100%", md: "auto" } }}>{actions}</Box>
      ) : null}
    </Stack>
  );
}
