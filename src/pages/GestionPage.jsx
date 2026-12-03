import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import SellRoundedIcon from "@mui/icons-material/SellRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import DirectionsCarRoundedIcon from "@mui/icons-material/DirectionsCarRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import ImageNotSupportedOutlinedIcon from "@mui/icons-material/ImageNotSupportedOutlined";
import { Vehicles, Expenses } from "../api.js";
import { formatAny_esCL, todayLocalYMD } from "../helpers/index.js";
import { currency, integer, percent, daysBetween, errorMessage } from "../helpers/format.js";
import PageHeader from "../components/PageHeader.jsx";
import KpiCard from "../components/KpiCard.jsx";
import MoneyField from "../components/MoneyField.jsx";
import { useNotify } from "../components/Notify.jsx";

const STALE_DAYS = 60; // días en stock a partir de los cuales se destaca

/* ---------- piezas visuales ---------- */

function Thumb({ src, alt, badge }) {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        overflow: "hidden",
        bgcolor: "action.hover",
      }}
    >
      {src ? (
        <Box
          component="img"
          src={src}
          alt={alt}
          loading="lazy"
          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <Stack alignItems="center" justifyContent="center" spacing={0.5} sx={{ height: "100%", color: "text.disabled" }}>
          <ImageNotSupportedOutlinedIcon />
          <Typography variant="caption">Sin imagen</Typography>
        </Stack>
      )}
      {badge ? <Box sx={{ position: "absolute", top: 10, left: 10 }}>{badge}</Box> : null}
    </Box>
  );
}

function Row({ label, value, strong = false, color }) {
  return (
    <Stack direction="row" justifyContent="space-between" spacing={1}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2"
        fontWeight={strong ? 800 : 600}
        color={color}
        sx={{ fontVariantNumeric: "tabular-nums", textAlign: "right" }}
      >
        {value}
      </Typography>
    </Stack>
  );
}

function EmptyState({ icon, title, text, action }) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, textAlign: "center", borderStyle: "dashed" }}>
      <Box sx={{ color: "text.disabled", mb: 1, "& svg": { fontSize: 44 } }}>{icon}</Box>
      <Typography fontWeight={700}>{title}</Typography>
      {text ? (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {text}
        </Typography>
      ) : null}
      {action ? <Box sx={{ mt: 2 }}>{action}</Box> : null}
    </Paper>
  );
}

function CardSkeleton() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <Skeleton variant="rectangular" sx={{ aspectRatio: "16 / 9", height: "auto" }} />
      <Box sx={{ p: 2 }}>
        <Skeleton width="60%" />
        <Skeleton width="40%" />
        <Skeleton variant="rounded" height={64} sx={{ mt: 1.5 }} />
      </Box>
    </Card>
  );
}

function DialogHeader({ title, subtitle, onClose }) {
  return (
    <DialogTitle sx={{ pr: 6 }}>
      <Typography variant="h6" component="span" sx={{ display: "block" }}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      ) : null}
      <IconButton onClick={onClose} sx={{ position: "absolute", right: 12, top: 12 }} aria-label="Cerrar">
        <CloseRoundedIcon />
      </IconButton>
    </DialogTitle>
  );
}

/* ---------- diálogo: nuevo vehículo ---------- */

function NewVehicleDialog({ open, onClose, onCreated }) {
  const notify = useNotify();
  const fullScreen = useMediaQuery(useTheme().breakpoints.down("sm"));
  const [name, setName] = useState("");
  const [patente, setPatente] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState(todayLocalYMD());
  const [image, setImage] = useState(null);
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);

  const preview = useMemo(() => (image ? URL.createObjectURL(image) : null), [image]);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const reset = () => {
    setName("");
    setPatente("");
    setPrice("");
    setDate(todayLocalYMD());
    setImage(null);
    setTouched(false);
  };

  const errors = {
    name: !name.trim() ? "Requerido" : "",
    patente: !patente.trim() ? "Requerido" : "",
    price: !Number(price) ? "Ingresa un monto mayor a 0" : "",
  };
  const valid = !errors.name && !errors.patente && !errors.price;

  const submit = async () => {
    setTouched(true);
    if (!valid) return;
    setSaving(true);
    try {
      const pat = patente.trim().toUpperCase();
      if (image) {
        const fd = new FormData();
        fd.append("name", name.trim());
        fd.append("patente", pat);
        fd.append("purchaseDate", date);
        fd.append("purchasePrice", String(Number(price)));
        fd.append("image", image);
        await Vehicles.create(fd);
      } else {
        await Vehicles.create({ name: name.trim(), patente: pat, purchaseDate: date, purchasePrice: Number(price) });
      }
      notify(`Vehículo ${pat} agregado`);
      reset();
      onCreated?.();
      onClose();
    } catch (err) {
      notify(errorMessage(err, "No se pudo agregar el vehículo."), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm" fullScreen={fullScreen}>
      <DialogHeader title="Nuevo vehículo" subtitle="Datos de compra de la unidad." onClose={onClose} />
      <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={7}>
            <TextField
              label="Nombre / modelo"
              placeholder="Ej: Toyota Yaris 2019"
              fullWidth
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={touched && !!errors.name}
              helperText={touched ? errors.name : " "}
            />
          </Grid>
          <Grid item xs={12} sm={5}>
            <TextField
              label="Patente"
              placeholder="ABCD12"
              fullWidth
              value={patente}
              onChange={(e) => setPatente(e.target.value.toUpperCase())}
              inputProps={{ maxLength: 8, style: { letterSpacing: "0.08em" } }}
              error={touched && !!errors.patente}
              helperText={touched ? errors.patente : " "}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MoneyField
              label="Precio de compra"
              fullWidth
              value={price}
              onChange={setPrice}
              error={touched && !!errors.price}
              helperText={touched ? errors.price : " "}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              type="date"
              label="Fecha de compra"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              helperText=" "
            />
          </Grid>
          <Grid item xs={12}>
            <Box
              component="label"
              sx={{
                display: "block",
                cursor: "pointer",
                borderRadius: 2.5,
                border: "2px dashed",
                borderColor: "divider",
                overflow: "hidden",
                transition: "border-color .15s",
                "&:hover": { borderColor: "primary.main" },
              }}
            >
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => setImage(e.target.files?.[0] || null)}
              />
              {preview ? (
                <Box sx={{ position: "relative" }}>
                  <Box component="img" src={preview} alt="Vista previa" sx={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }} />
                  <Chip
                    label="Cambiar imagen"
                    size="small"
                    sx={{ position: "absolute", bottom: 10, right: 10, bgcolor: "background.paper" }}
                  />
                </Box>
              ) : (
                <Stack alignItems="center" spacing={0.5} sx={{ py: 3, color: "text.secondary" }}>
                  <CloudUploadRoundedIcon />
                  <Typography variant="body2" fontWeight={700}>
                    Subir imagen (opcional)
                  </Typography>
                  <Typography variant="caption">Recomendado: foto horizontal</Typography>
                </Stack>
              )}
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} disabled={saving} color="inherit">
          Cancelar
        </Button>
        <Button
          variant="contained"
          onClick={submit}
          disabled={saving}
          startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <AddRoundedIcon />}
        >
          Agregar vehículo
        </Button>
      </DialogActions>
    </Dialog>
  );
}

/* ---------- diálogo: gastos de un vehículo ---------- */

function ExpensesDialog({ vehicle, onClose, onChanged }) {
  const notify = useNotify();
  const fullScreen = useMediaQuery(useTheme().breakpoints.down("sm"));
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(todayLocalYMD());
  const [concept, setConcept] = useState("");
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmId, setConfirmId] = useState(null);

  const load = async (id) => {
    setLoading(true);
    try {
      const list = await Expenses.list(id);
      setItems(Array.isArray(list) ? list : []);
    } catch (err) {
      notify(errorMessage(err, "No se pudieron cargar los gastos."), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (vehicle?._id) {
      setItems([]);
      setConcept("");
      setAmount("");
      setConfirmId(null);
      load(vehicle._id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicle?._id]);

  const total = items.reduce((a, g) => a + Number(g.amount || 0), 0);
  const canSave = concept.trim() && Number(amount) > 0;

  const add = async (e) => {
    e?.preventDefault();
    if (!canSave) return;
    setSaving(true);
    try {
      await Expenses.create({ vehicleId: vehicle._id, date, name: concept.trim(), amount: Number(amount) });
      notify("Gasto registrado");
      setConcept("");
      setAmount("");
      await load(vehicle._id);
      onChanged?.();
    } catch (err) {
      notify(errorMessage(err, "No se pudo registrar el gasto."), "error");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await Expenses.remove(id);
      notify("Gasto eliminado", "info");
      setConfirmId(null);
      await load(vehicle._id);
      onChanged?.();
    } catch (err) {
      notify(errorMessage(err, "No se pudo eliminar el gasto."), "error");
    }
  };

  return (
    <Dialog open={!!vehicle} onClose={onClose} fullWidth maxWidth="sm" fullScreen={fullScreen}>
      {vehicle ? (
        <>
          <DialogHeader title="Gastos operativos" subtitle={`${vehicle.patente} · ${vehicle.name}`} onClose={onClose} />
          <DialogContent dividers>
            <Box component="form" onSubmit={add}>
              <Grid container spacing={1.5}>
                <Grid item xs={12} sm={5}>
                  <TextField
                    label="Concepto"
                    placeholder="Ej: Cambio de aceite"
                    fullWidth
                    autoFocus
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <MoneyField label="Monto" fullWidth value={amount} onChange={setAmount} />
                </Grid>
                <Grid item xs={6} sm={4}>
                  <TextField
                    type="date"
                    label="Fecha"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={!canSave || saving}
                    startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <AddRoundedIcon />}
                  >
                    Registrar gasto
                  </Button>
                </Grid>
              </Grid>
            </Box>

            <Divider sx={{ my: 2.5 }} />

            <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: 1 }}>
              <Typography variant="subtitle1">
                Historial {items.length ? `(${items.length})` : ""}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total: <b>{currency(total)}</b>
              </Typography>
            </Stack>

            {loading ? (
              <Stack spacing={1}>
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} variant="rounded" height={48} />
                ))}
              </Stack>
            ) : items.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: "center" }}>
                Aún no hay gastos para este vehículo.
              </Typography>
            ) : (
              <Stack spacing={0.75}>
                {items.map((g) => (
                  <Paper key={g._id} variant="outlined" sx={{ px: 1.5, py: 1, borderRadius: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={600} noWrap>
                          {g.name || "Sin concepto"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {formatAny_esCL(g.date)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" fontWeight={700} sx={{ fontVariantNumeric: "tabular-nums" }}>
                        {currency(g.amount)}
                      </Typography>
                      {confirmId === g._id ? (
                        <Stack direction="row" spacing={0.5}>
                          <Button size="small" color="error" variant="contained" onClick={() => remove(g._id)} sx={{ minHeight: 30 }}>
                            Eliminar
                          </Button>
                          <Button size="small" color="inherit" onClick={() => setConfirmId(null)} sx={{ minHeight: 30 }}>
                            No
                          </Button>
                        </Stack>
                      ) : (
                        <Tooltip title="Eliminar gasto">
                          <IconButton size="small" onClick={() => setConfirmId(g._id)}>
                            <DeleteOutlineRoundedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            )}
          </DialogContent>
        </>
      ) : null}
    </Dialog>
  );
}

/* ---------- diálogo: vender ---------- */

function SellDialog({ vehicle, opTotal, onClose, onSold }) {
  const notify = useNotify();
  const [price, setPrice] = useState("");
  const [date, setDate] = useState(todayLocalYMD());
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (vehicle) {
      setPrice("");
      setDate(todayLocalYMD());
    }
  }, [vehicle]);

  if (!vehicle) return <Dialog open={false} />;

  const cost = Number(vehicle.purchasePrice || 0) + Number(opTotal || 0);
  const sale = Number(price || 0);
  const profit = sale - cost;
  const margin = sale ? (profit / sale) * 100 : 0;
  const profitColor = profit >= 0 ? "success.main" : "error.main";

  const submit = async () => {
    if (!sale) return;
    setSaving(true);
    try {
      await Vehicles.markSold(vehicle._id, { soldPrice: sale, soldDate: date });
      notify(`${vehicle.patente} marcado como vendido · utilidad ${currency(profit)}`);
      onSold?.();
      onClose();
    } catch (err) {
      notify(errorMessage(err, "No se pudo registrar la venta."), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="xs">
      <DialogHeader title="Registrar venta" subtitle={`${vehicle.patente} · ${vehicle.name}`} onClose={onClose} />
      <DialogContent dividers>
        <Stack spacing={2}>
          <MoneyField label="Precio de venta" fullWidth autoFocus value={price} onChange={setPrice} />
          <TextField
            type="date"
            label="Fecha de venta"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
            <Stack spacing={0.75}>
              <Row label="Compra" value={currency(vehicle.purchasePrice)} />
              <Row label="Gastos operativos" value={currency(opTotal)} />
              <Row label="Costo total" value={currency(cost)} strong />
              <Divider />
              <Row label="Utilidad estimada" value={sale ? currency(profit) : "—"} strong color={sale ? profitColor : undefined} />
              <Row label="Margen" value={sale ? percent(margin) : "—"} color={sale ? profitColor : undefined} />
            </Stack>
          </Paper>
          {sale && profit < 0 ? (
            <Alert severity="warning" variant="outlined">
              El precio de venta está bajo el costo total.
            </Alert>
          ) : null}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} disabled={saving} color="inherit">
          Cancelar
        </Button>
        <Button
          variant="contained"
          color="success"
          onClick={submit}
          disabled={!sale || saving}
          startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <CheckCircleRoundedIcon />}
        >
          Confirmar venta
        </Button>
      </DialogActions>
    </Dialog>
  );
}

/* ---------- página ---------- */

const SORTS = {
  recent: { label: "Más recientes", fn: (a, b, key) => new Date(b[key]) - new Date(a[key]) },
  oldest: { label: "Más antiguos", fn: (a, b, key) => new Date(a[key]) - new Date(b[key]) },
  name: { label: "Nombre A-Z", fn: (a, b) => String(a.name).localeCompare(String(b.name)) },
};

export default function GestionPage() {
  const notify = useNotify();
  const theme = useTheme();
  const [vehicles, setVehicles] = useState([]);
  const [expenseSumByVeh, setExpenseSumByVeh] = useState({});
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("activos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");

  const [newOpen, setNewOpen] = useState(false);
  const [expVehicle, setExpVehicle] = useState(null);
  const [sellVehicle, setSellVehicle] = useState(null);

  const loadData = async () => {
    try {
      const [vs, sums] = await Promise.all([Vehicles.list(true), Expenses.summary()]);
      setVehicles(Array.isArray(vs) ? vs : []);
      setExpenseSumByVeh(sums || {});
    } catch (err) {
      notify(errorMessage(err, "No se pudieron cargar los vehículos."), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const opOf = (id) => Number(expenseSumByVeh[id] || 0);

  const activos = useMemo(() => vehicles.filter((v) => !v.soldDate), [vehicles]);
  const vendidos = useMemo(() => vehicles.filter((v) => !!v.soldDate), [vehicles]);

  const visible = useMemo(() => {
    const base = tab === "activos" ? activos : vendidos;
    const key = tab === "activos" ? "purchaseDate" : "soldDate";
    const q = query.trim().toLowerCase();
    return base
      .filter((v) => !q || `${v.patente} ${v.name}`.toLowerCase().includes(q))
      .sort((a, b) => SORTS[sort].fn(a, b, key));
  }, [tab, activos, vendidos, query, sort]);

  const capitalActivo = activos.reduce((a, v) => a + Number(v.purchasePrice || 0) + opOf(v._id), 0);
  const totalOperativo = Object.values(expenseSumByVeh).reduce((a, n) => a + Number(n || 0), 0);
  const utilidadVendidos = vendidos.reduce(
    (a, v) => a + Number(v.soldPrice || 0) - Number(v.purchasePrice || 0) - opOf(v._id),
    0
  );

  const summary = [
    {
      title: "En stock",
      value: integer(activos.length),
      subtitle: "Vehículos activos",
      color: "#38BDF8",
      icon: <DirectionsCarRoundedIcon />,
    },
    {
      title: "Capital en stock",
      value: currency(capitalActivo),
      subtitle: "Compra + gastos de activos",
      color: "#3B82F6",
      icon: <AccountBalanceWalletRoundedIcon />,
    },
    {
      title: "Vendidos",
      value: integer(vendidos.length),
      subtitle: `Utilidad acumulada ${currency(utilidadVendidos)}`,
      color: "#22C55E",
      icon: <SellRoundedIcon />,
    },
    {
      title: "Gasto operativo",
      value: currency(totalOperativo),
      subtitle: "Acumulado registrado",
      color: "#EF4444",
      icon: <ReceiptLongRoundedIcon />,
    },
  ];

  const renderActive = (v) => {
    const op = opOf(v._id);
    const total = Number(v.purchasePrice || 0) + op;
    const days = daysBetween(v.purchaseDate);
    const stale = days >= STALE_DAYS;

    return (
      <Card sx={{ borderRadius: 3, height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Thumb
          src={v.imageUrl}
          alt={`${v.patente} ${v.name}`}
          badge={
            <Chip
              size="small"
              icon={<ScheduleRoundedIcon />}
              label={`${days} día${days === 1 ? "" : "s"} en stock`}
              color={stale ? "warning" : "default"}
              sx={{ bgcolor: stale ? undefined : alpha(theme.palette.background.paper, 0.9), backdropFilter: "blur(6px)" }}
            />
          }
        />
        <Box sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column" }}>
          <Typography variant="overline" color="text.secondary" sx={{ lineHeight: 1.4, letterSpacing: "0.1em", fontWeight: 800 }}>
            {v.patente}
          </Typography>
          <Typography fontWeight={700} noWrap title={v.name} sx={{ mb: 1.5 }}>
            {v.name}
          </Typography>

          <Stack spacing={0.5} sx={{ mb: 2 }}>
            <Row label={`Compra · ${formatAny_esCL(v.purchaseDate)}`} value={currency(v.purchasePrice)} />
            <Row label="Gastos operativos" value={currency(op)} />
            <Divider sx={{ my: 0.5 }} />
            <Row label="Total invertido" value={currency(total)} strong />
          </Stack>

          <Stack direction="row" spacing={1} sx={{ mt: "auto" }}>
            <Button fullWidth variant="outlined" color="inherit" startIcon={<ReceiptLongRoundedIcon />} onClick={() => setExpVehicle(v)}>
              Gastos
            </Button>
            <Button fullWidth variant="contained" color="success" startIcon={<SellRoundedIcon />} onClick={() => setSellVehicle(v)}>
              Vender
            </Button>
          </Stack>
        </Box>
      </Card>
    );
  };

  const renderSold = (v) => {
    const op = opOf(v._id);
    const cost = Number(v.purchasePrice || 0) + op;
    const profit = Number(v.soldPrice || 0) - cost;
    const margin = v.soldPrice ? (profit / v.soldPrice) * 100 : 0;
    const days = daysBetween(v.purchaseDate, v.soldDate);
    const positive = profit >= 0;

    return (
      <Card sx={{ borderRadius: 3, height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Thumb
          src={v.imageUrl}
          alt={`${v.patente} ${v.name}`}
          badge={<Chip size="small" color="success" icon={<CheckCircleRoundedIcon />} label="Vendido" />}
        />
        <Box sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column" }}>
          <Typography variant="overline" color="text.secondary" sx={{ lineHeight: 1.4, letterSpacing: "0.1em", fontWeight: 800 }}>
            {v.patente}
          </Typography>
          <Typography fontWeight={700} noWrap title={v.name} sx={{ mb: 1.5 }}>
            {v.name}
          </Typography>

          <Stack spacing={0.5} sx={{ mb: 2 }}>
            <Row label={`Venta · ${formatAny_esCL(v.soldDate)}`} value={currency(v.soldPrice)} />
            <Row label={`Compra · ${formatAny_esCL(v.purchaseDate)}`} value={currency(v.purchasePrice)} />
            <Row label="Gastos operativos" value={currency(op)} />
            <Row label="Tiempo de venta" value={`${days} días`} />
          </Stack>

          <Box
            sx={{
              mt: "auto",
              p: 1.5,
              borderRadius: 2,
              bgcolor: alpha(positive ? theme.palette.success.main : theme.palette.error.main, 0.1),
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="baseline">
              <Typography variant="body2" fontWeight={700}>
                Utilidad
              </Typography>
              <Typography variant="h6" fontWeight={800} color={positive ? "success.main" : "error.main"}>
                {currency(profit)}
              </Typography>
            </Stack>
            <Typography variant="caption" color="text.secondary">
              Margen {percent(margin)} · costo total {currency(cost)}
            </Typography>
          </Box>
        </Box>
      </Card>
    );
  };

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <PageHeader
        eyebrow="Operación diaria"
        title="Gestión de vehículos"
        description="Registra unidades, carga gastos y cierra ventas."
        actions={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddRoundedIcon />}
            onClick={() => setNewOpen(true)}
            sx={{ width: { xs: "100%", md: "auto" } }}
          >
            Nuevo vehículo
          </Button>
        }
      />

      <Grid container spacing={{ xs: 1.25, sm: 1.75 }} sx={{ mb: 3 }}>
        {summary.map((c) => (
          <Grid item xs={6} lg={3} key={c.title}>
            {loading ? <Skeleton variant="rounded" height={92} sx={{ borderRadius: 3 }} /> : <KpiCard {...c} />}
          </Grid>
        ))}
      </Grid>

      {/* Barra de herramientas */}
      <Paper sx={{ borderRadius: 3, mb: 2, px: { xs: 1.5, md: 2 }, pt: 0.5, pb: { xs: 1.5, md: 0.5 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 1, md: 2 }}
          alignItems={{ xs: "stretch", md: "center" }}
        >
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{ flex: 1, minHeight: 52, "& .MuiTab-root": { minHeight: 52, fontWeight: 700, textTransform: "none" } }}
          >
            <Tab
              value="activos"
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <span>Activos</span>
                  <Chip size="small" label={activos.length} color={tab === "activos" ? "primary" : "default"} />
                </Stack>
              }
            />
            <Tab
              value="vendidos"
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <span>Vendidos</span>
                  <Chip size="small" label={vendidos.length} color={tab === "vendidos" ? "primary" : "default"} />
                </Stack>
              }
            />
          </Tabs>

          <Stack direction="row" spacing={1}>
            <TextField
              placeholder="Buscar…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
                endAdornment: query ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setQuery("")} aria-label="Limpiar búsqueda">
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              }}
              sx={{ flex: 1, minWidth: { md: 260 } }}
            />
            <TextField select value={sort} onChange={(e) => setSort(e.target.value)} sx={{ width: { xs: 128, md: 160 }, flexShrink: 0 }}>
              {Object.entries(SORTS).map(([k, s]) => (
                <MenuItem key={k} value={k}>
                  {s.label}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </Stack>
      </Paper>

      {/* Listado */}
      {loading ? (
        <Grid container spacing={2}>
          {[0, 1, 2].map((i) => (
            <Grid item xs={12} sm={6} lg={4} key={i}>
              <CardSkeleton />
            </Grid>
          ))}
        </Grid>
      ) : visible.length === 0 ? (
        query ? (
          <EmptyState
            icon={<SearchIcon />}
            title="Sin coincidencias"
            text={`No hay vehículos ${tab} que coincidan con "${query}".`}
            action={<Button onClick={() => setQuery("")}>Limpiar búsqueda</Button>}
          />
        ) : tab === "activos" ? (
          <EmptyState
            icon={<DirectionsCarRoundedIcon />}
            title="No hay vehículos en stock"
            text="Agrega tu primera unidad para comenzar a registrar gastos."
            action={
              <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setNewOpen(true)}>
                Nuevo vehículo
              </Button>
            }
          />
        ) : (
          <EmptyState icon={<SellRoundedIcon />} title="Aún no hay ventas" text="Las unidades vendidas aparecerán aquí." />
        )
      ) : (
        <Grid container spacing={2}>
          {visible.map((v) => (
            <Grid item xs={12} sm={6} lg={4} xl={3} key={v._id}>
              {tab === "activos" ? renderActive(v) : renderSold(v)}
            </Grid>
          ))}
        </Grid>
      )}

      <NewVehicleDialog open={newOpen} onClose={() => setNewOpen(false)} onCreated={loadData} />
      <ExpensesDialog vehicle={expVehicle} onClose={() => setExpVehicle(null)} onChanged={loadData} />
      <SellDialog
        vehicle={sellVehicle}
        opTotal={sellVehicle ? opOf(sellVehicle._id) : 0}
        onClose={() => setSellVehicle(null)}
        onSold={() => {
          loadData();
          setTab("vendidos");
        }}
      />
    </Box>
  );
}
