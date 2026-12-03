// Formateadores compartidos (es-CL)

export const currency = (n) =>
  Number(n ?? 0).toLocaleString("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  });

// $1,2 M / $350 mil — para ejes de gráficos
export const compactCurrency = (n) => {
  const v = Number(n ?? 0);
  const abs = Math.abs(v);
  const sign = v < 0 ? "-" : "";
  if (abs >= 1_000_000)
    return `${sign}$${(abs / 1_000_000).toLocaleString("es-CL", { maximumFractionDigits: 1 })} M`;
  if (abs >= 1_000)
    return `${sign}$${Math.round(abs / 1_000).toLocaleString("es-CL")} mil`;
  return `${sign}$${abs.toLocaleString("es-CL")}`;
};

export const integer = (n) =>
  Math.round(Number(n ?? 0)).toLocaleString("es-CL", { maximumFractionDigits: 0 });

export const percent = (n) =>
  `${Number(n ?? 0).toLocaleString("es-CL", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}%`;

// Días transcurridos entre una fecha y hoy (o otra fecha)
export const daysBetween = (from, to = new Date()) => {
  if (!from) return 0;
  const a = new Date(from);
  const b = new Date(to);
  return Math.max(0, Math.round((b - a) / 86_400_000));
};

// Extrae mensaje legible de un error de axios
export const errorMessage = (err, fallback = "Ocurrió un error inesperado.") =>
  err?.response?.data?.error || err?.response?.data?.message || err?.message || fallback;
