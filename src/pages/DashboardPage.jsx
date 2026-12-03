import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Skeleton,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import PercentRoundedIcon from "@mui/icons-material/PercentRounded";
import ShowChartRoundedIcon from "@mui/icons-material/ShowChartRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import DirectionsCarRoundedIcon from "@mui/icons-material/DirectionsCarRounded";
import SellRoundedIcon from "@mui/icons-material/SellRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Metrics, Vehicles } from "../api.js";
import KpiCard from "../components/KpiCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useNotify } from "../components/Notify.jsx";
import { currency, compactCurrency, integer, percent, errorMessage } from "../helpers/format.js";
import { todayLocalYMD } from "../helpers/index.js";

const ymdDaysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};

const PRESETS = [
  { key: "30", label: "30 días", range: () => [ymdDaysAgo(30), todayLocalYMD()] },
  { key: "90", label: "90 días", range: () => [ymdDaysAgo(90), todayLocalYMD()] },
  { key: "ytd", label: "Este año", range: () => [`${new Date().getFullYear()}-01-01`, todayLocalYMD()] },
  { key: "365", label: "12 meses", range: () => [ymdDaysAgo(365), todayLocalYMD()] },
];

const COLORS = {
  ingresos: "#22C55E",
  gastos: "#EF4444",
  inversion: "#3B82F6",
  utilidad: "#F59E0B",
};

const tone = (v, pos, neg = "#EF4444") => (v >= 0 ? pos : neg);
const valueTone = (v) => (v >= 0 ? "text.primary" : "error.main");

function SectionHeader({ icon, title, subtitle, chipLabel, chipColor = "default" }) {
  return (
    <Stack direction="row" spacing={1.25} alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
      <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0 }}>
        {icon ? <Box sx={{ color: "primary.main", display: "flex" }}>{icon}</Box> : null}
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6">{title}</Typography>
          {subtitle ? (
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          ) : null}
        </Box>
      </Stack>
      {chipLabel ? <Chip label={chipLabel} color={chipColor} size="small" variant="outlined" /> : null}
    </Stack>
  );
}

function KpiSkeleton() {
  return (
    <Paper sx={{ p: 2.25, height: "100%", borderRadius: 3 }}>
      <Stack direction="row" spacing={1.5}>
        <Skeleton variant="rounded" width={40} height={40} />
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" width="50%" />
          <Skeleton variant="text" width="75%" height={34} />
        </Box>
      </Stack>
    </Paper>
  );
}

function ChartTooltip({ active, payload, label }) {
  const theme = useTheme();
  if (!active || !payload?.length) return null;
  return (
    <Paper sx={{ p: 1.25, borderRadius: 2, boxShadow: theme.shadows[6], minWidth: 180 }}>
      {label ? (
        <Typography variant="body2" fontWeight={700} sx={{ mb: 0.5 }}>
          {payload[0]?.payload?.name || label}
        </Typography>
      ) : null}
      {payload.map((p) => (
        <Stack key={p.name} direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: p.color || p.payload?.fill }} />
            <Typography variant="caption" color="text.secondary">
              {p.name}
            </Typography>
          </Stack>
          <Typography variant="caption" fontWeight={700}>
            {currency(p.value)}
          </Typography>
        </Stack>
      ))}
    </Paper>
  );
}

function EmptyChart({ text = "Sin datos para el período seleccionado." }) {
  return (
    <Stack alignItems="center" justifyContent="center" spacing={1} sx={{ height: "100%", color: "text.secondary" }}>
      <BarChartRoundedIcon sx={{ fontSize: 40, opacity: 0.4 }} />
      <Typography variant="body2">{text}</Typography>
    </Stack>
  );
}

export default function DashboardPage() {
  const [preset, setPreset] = useState("90");
  const [startDate, setStartDate] = useState(ymdDaysAgo(90));
  const [endDate, setEndDate] = useState(todayLocalYMD());
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [historicalMetrics, setHistoricalMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const theme = useTheme();
  const notify = useNotify();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchMetrics = useCallback(async (filters) => {
    setLoading(true);
    setError("");
    try {
      const [rangeMetrics, historyMetrics] = await Promise.all([
        Metrics.get(filters),
        Metrics.get({ vehicleId: filters.vehicleId }),
      ]);
      setMetrics(rangeMetrics);
      setHistoricalMetrics(historyMetrics);
    } catch (err) {
      setError(errorMessage(err, "No se pudieron cargar las métricas."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    Vehicles.list(true)
      .then((list) => setVehicleOptions(Array.isArray(list) ? list : []))
      .catch((err) => notify(errorMessage(err, "No se pudo cargar la lista de vehículos."), "error"));
    fetchMetrics({ startDate, endDate });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentFilters = (overrides = {}) => ({
    startDate,
    endDate,
    vehicleId: selectedVehicle?._id || undefined,
    ...overrides,
  });

  const applyPreset = (_, key) => {
    if (!key) return;
    const p = PRESETS.find((x) => x.key === key);
    const [s, e] = p.range();
    setPreset(key);
    setStartDate(s);
    setEndDate(e);
    fetchMetrics(currentFilters({ startDate: s, endDate: e }));
  };

  const onVehicleChange = (_, v) => {
    setSelectedVehicle(v);
    fetchMetrics(currentFilters({ vehicleId: v?._id || undefined }));
  };

  const resetFilters = () => {
    const [s, e] = PRESETS[1].range();
    setPreset("90");
    setStartDate(s);
    setEndDate(e);
    setSelectedVehicle(null);
    fetchMetrics({ startDate: s, endDate: e });
  };

  const dateInvalid = startDate && endDate && startDate > endDate;

  const byVehicle = useMemo(
    () =>
      (metrics?.perVehicle || [])
        .filter((v) => (v.investedRange ?? 0) || (v.opExpenses ?? 0) || (v.income ?? 0) || (v.profit ?? 0))
        .map((v) => ({
        patente: v.patente || v.name || "—",
        name: `${v.patente || ""} ${v.name || ""}`.trim(),
        Inversión: v.investedRange ?? 0,
        Gastos: v.opExpenses ?? 0,
        Ingresos: v.income ?? 0,
        Utilidad: v.profit ?? 0,
      })),
    [metrics]
  );

  const pie = useMemo(
    () =>
      metrics
        ? [
            { name: "Ingresos", value: metrics.totalIngresos ?? 0, fill: COLORS.ingresos },
            { name: "Gastos", value: metrics.totalExpenses ?? 0, fill: COLORS.gastos },
          ]
        : [],
    [metrics]
  );
  const pieTotal = pie.reduce((a, b) => a + b.value, 0);

  const soldCount = useMemo(
    () => metrics?.perVehicle?.filter((v) => (v.income ?? 0) > 0).length ?? 0,
    [metrics]
  );
  const avgTicket = metrics?.totalIngresos && soldCount ? metrics.totalIngresos / soldCount : 0;
  const marginPct = metrics?.totalIngresos ? (metrics.totalProfit / metrics.totalIngresos) * 100 : 0;
  const roiPct = metrics?.totalInversionRange ? (metrics.totalProfit / metrics.totalInversionRange) * 100 : 0;
  const profit = metrics?.totalProfit ?? 0;

  const primaryCards = [
    {
      title: "Ingresos",
      value: currency(metrics?.totalIngresos),
      color: COLORS.ingresos,
      icon: <PaymentsRoundedIcon />,
      subtitle: `${integer(soldCount)} venta${soldCount === 1 ? "" : "s"} en el período`,
    },
    {
      title: "Utilidad",
      value: currency(profit),
      color: tone(profit, COLORS.utilidad),
      valueColor: valueTone(profit),
      icon: <TrendingUpRoundedIcon />,
      subtitle: "Ingresos − costo total",
    },
    {
      title: "Margen",
      value: metrics?.totalIngresos ? percent(marginPct) : "—",
      color: tone(marginPct, "#F97316"),
      valueColor: valueTone(marginPct),
      icon: <PercentRoundedIcon />,
      helperText: "Margen = utilidad / ingresos del período",
      subtitle: "Sobre ventas",
    },
    {
      title: "ROI",
      value: metrics?.totalInversionRange ? percent(roiPct) : "—",
      color: tone(roiPct, "#06B6D4"),
      valueColor: valueTone(roiPct),
      icon: <ShowChartRoundedIcon />,
      helperText: "ROI = utilidad / inversión del período",
      subtitle: "Retorno sobre inversión",
    },
  ];

  const secondaryCards = [
    {
      title: "Gastos operativos",
      value: currency(metrics?.totalOpExpenses),
      color: COLORS.gastos,
      icon: <ReceiptLongRoundedIcon />,
    },
    {
      title: "Inversión del período",
      value: currency(metrics?.totalInversionRange),
      color: COLORS.inversion,
      icon: <AccountBalanceWalletRoundedIcon />,
      helperText: "Compras + gastos registrados dentro del período",
    },
    {
      title: "Ticket promedio",
      value: soldCount ? currency(avgTicket) : "—",
      color: "#84CC16",
      icon: <SellRoundedIcon />,
    },
    {
      title: "Días promedio de venta",
      value: metrics?.avgDaysToSell ? `${integer(metrics.avgDaysToSell)} días` : "—",
      color: "#6366F1",
      icon: <ScheduleRoundedIcon />,
      helperText: "Tiempo medio entre compra y venta",
    },
  ];

  const historicalCards = [
    {
      title: "Utilidad histórica",
      value: currency(historicalMetrics?.totalProfit),
      color: tone(historicalMetrics?.totalProfit ?? 0, "#A855F7"),
      valueColor: valueTone(historicalMetrics?.totalProfit ?? 0),
      icon: <TrendingUpRoundedIcon />,
    },
    {
      title: "Gasto operativo histórico",
      value: currency(historicalMetrics?.totalOpExpenses),
      color: "#DC2626",
      icon: <ReceiptLongRoundedIcon />,
    },
    {
      title: "Inversión global",
      value: currency(historicalMetrics?.totalInversionGlobal),
      color: COLORS.inversion,
      icon: <DirectionsCarRoundedIcon />,
    },
  ];

  const barHeight = isMobile ? 320 : 380;
  const chartMinWidth = Math.max(320, byVehicle.length * 90);
  const tick = { fontSize: isMobile ? 10 : 12, fill: theme.palette.text.secondary };
  const shorten = (s = "", max = 14) => (s.length <= max ? s : `${s.slice(0, max - 1).trim()}…`);

  const renderCards = (cards, cols, emphasis = false) =>
    loading
      ? cards.map((c) => (
          <Grid item {...cols} key={`sk-${c.title}`}>
            <KpiSkeleton />
          </Grid>
        ))
      : cards.map((c) => (
          <Grid item {...cols} key={c.title}>
            <KpiCard {...c} emphasis={emphasis} />
          </Grid>
        ));

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <PageHeader
        eyebrow="Visión general"
        title="Dashboard financiero"
        description="Resultados del período, comparación con el histórico y desempeño por vehículo."
      />

      {/* Filtros */}
      <Paper sx={{ p: { xs: 2, md: 2.5 }, mb: 3, borderRadius: 3 }}>
        <Stack spacing={2}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", md: "center" }}
          >
            <ToggleButtonGroup
              exclusive
              size="small"
              value={preset}
              onChange={applyPreset}
              sx={{
                width: { xs: "100%", md: "auto" },
                "& .MuiToggleButton-root": {
                  flex: { xs: 1, md: "initial" },
                  px: { xs: 0.5, sm: 1.75 },
                  textTransform: "none",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  fontSize: { xs: "0.78rem", sm: "0.85rem" },
                },
              }}
            >
              {PRESETS.map((p) => (
                <ToggleButton key={p.key} value={p.key}>
                  {p.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>

            <Button
              variant="text"
              startIcon={<RefreshRoundedIcon />}
              onClick={resetFilters}
              disabled={loading}
              sx={{ alignSelf: { xs: "flex-start", md: "center" } }}
            >
              Restablecer
            </Button>
          </Stack>

          <Grid container spacing={1.5} alignItems="flex-start">
            <Grid item xs={6} md={3}>
              <TextField
                type="date"
                label="Desde"
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setPreset(null);
                }}
                error={!!dateInvalid}
                fullWidth
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                type="date"
                label="Hasta"
                InputLabelProps={{ shrink: true }}
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setPreset(null);
                }}
                error={!!dateInvalid}
                helperText={dateInvalid ? "Debe ser posterior a 'Desde'" : null}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Autocomplete
                options={vehicleOptions}
                value={selectedVehicle}
                onChange={onVehicleChange}
                getOptionKey={(o) => o._id}
                isOptionEqualToValue={(o, v) => o._id === v._id}
                getOptionLabel={(o) => (o ? `${o.patente ?? ""} ${o.name ?? ""}`.trim() : "")}
                renderInput={(params) => (
                  <TextField {...params} label="Vehículo" placeholder="Todos los vehículos" fullWidth />
                )}
                noOptionsText="Sin coincidencias"
                clearOnEscape
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                variant="contained"
                fullWidth
                disabled={loading || !!dateInvalid}
                onClick={() => fetchMetrics(currentFilters())}
                sx={{ minHeight: 42 }}
              >
                {loading ? "Cargando…" : "Aplicar fechas"}
              </Button>
            </Grid>
          </Grid>
        </Stack>
      </Paper>

      {error ? (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => fetchMetrics(currentFilters())}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      ) : null}

      {/* Período */}
      <SectionHeader
        icon={<ShowChartRoundedIcon />}
        title="Resultados del período"
        chipLabel={selectedVehicle ? selectedVehicle.patente : "Todos los vehículos"}
        chipColor="primary"
      />
      <Grid container spacing={1.75} sx={{ mb: 1.75 }}>
        {renderCards(primaryCards, { xs: 6, lg: 3 }, true)}
      </Grid>
      <Grid container spacing={1.75} sx={{ mb: 3.5 }}>
        {renderCards(secondaryCards, { xs: 6, lg: 3 })}
      </Grid>

      {/* Gráficos */}
      <Grid container spacing={2} sx={{ mb: 3.5 }}>
        <Grid item xs={12} xl={8}>
          <Paper sx={{ p: { xs: 1.5, sm: 2, md: 2.5 }, height: "100%", borderRadius: 3 }}>
            <SectionHeader title="Comparativa por vehículo" subtitle="Unidades con movimiento en el período." />
            <Box sx={{ width: "100%", overflowX: { xs: "auto", md: "visible" }, overflowY: "hidden" }}>
              <Box sx={{ minWidth: { xs: chartMinWidth, md: 0 }, width: "100%", height: barHeight }}>
                {loading ? (
                  <Skeleton variant="rounded" width="100%" height="100%" />
                ) : byVehicle.length === 0 ? (
                  <EmptyChart />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={byVehicle}
                      margin={isMobile ? { top: 8, right: 8, bottom: 8, left: 0 } : { top: 16, right: 16, bottom: 8, left: 8 }}
                      barCategoryGap={isMobile ? "18%" : "14%"}
                    >
                      <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={alpha(theme.palette.text.primary, 0.1)} />
                      <XAxis
                        dataKey="patente"
                        tick={tick}
                        tickLine={false}
                        axisLine={false}
                        interval={0}
                        angle={0}
                        textAnchor="middle"
                        height={28}
                        tickFormatter={(v) => shorten(String(v), 10)}
                      />
                      <YAxis tick={tick} width={isMobile ? 62 : 76} tickLine={false} axisLine={false} tickFormatter={compactCurrency} />
                      <Tooltip content={<ChartTooltip />} cursor={{ fill: alpha(theme.palette.primary.main, 0.06) }} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: isMobile ? 11 : 12, paddingTop: 12 }} />
                      <Bar dataKey="Inversión" fill={COLORS.inversion} radius={[5, 5, 0, 0]} maxBarSize={36} />
                      <Bar dataKey="Gastos" fill={COLORS.gastos} radius={[5, 5, 0, 0]} maxBarSize={36} />
                      <Bar dataKey="Ingresos" fill={COLORS.ingresos} radius={[5, 5, 0, 0]} maxBarSize={36} />
                      <Bar dataKey="Utilidad" fill={COLORS.utilidad} radius={[5, 5, 0, 0]} maxBarSize={36} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} xl={4}>
          <Paper sx={{ p: { xs: 1.5, sm: 2, md: 2.5 }, height: "100%", borderRadius: 3 }}>
            <SectionHeader title="Ingresos vs gastos" subtitle="Proporción del período." />
            <Box sx={{ height: isMobile ? 280 : 320, position: "relative" }}>
              {loading ? (
                <Skeleton variant="circular" width={220} height={220} sx={{ mx: "auto", mt: 3 }} />
              ) : pieTotal === 0 ? (
                <EmptyChart />
              ) : (
                <>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pie} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={2} stroke="none">
                        {pie.map((p) => (
                          <Cell key={p.name} fill={p.fill} />
                        ))}
                      </Pie>
                      <Tooltip content={<ChartTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <Stack
                    alignItems="center"
                    justifyContent="center"
                    sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      Resultado
                    </Typography>
                    <Typography variant="h6" fontWeight={800} color={valueTone(profit)}>
                      {compactCurrency(profit)}
                    </Typography>
                  </Stack>
                </>
              )}
            </Box>
            {!loading && pieTotal > 0 ? (
              <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 1 }}>
                {pie.map((p) => (
                  <Stack key={p.name} alignItems="center">
                    <Stack direction="row" spacing={0.75} alignItems="center">
                      <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: p.fill }} />
                      <Typography variant="caption" color="text.secondary">
                        {p.name}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" fontWeight={700}>
                      {currency(p.value)}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            ) : null}
          </Paper>
        </Grid>
      </Grid>

      {/* Histórico */}
      <SectionHeader
        icon={<HistoryRoundedIcon />}
        title="Histórico acumulado"
        subtitle="Total del negocio, sin filtro de fechas."
        chipLabel="Sin fecha"
        chipColor="secondary"
      />
      <Grid container spacing={1.75}>
        {renderCards(historicalCards, { xs: 12, sm: 6, md: 4 })}
      </Grid>
    </Box>
  );
}
