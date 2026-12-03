import React from "react";
import { InputAdornment, TextField } from "@mui/material";

// Campo de monto en CLP: guarda solo dígitos, muestra con separador de miles.
export default function MoneyField({ value, onChange, ...props }) {
  const display = value ? Number(value).toLocaleString("es-CL") : "";

  return (
    <TextField
      {...props}
      value={display}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
      inputProps={{ inputMode: "numeric", ...(props.inputProps || {}) }}
      InputProps={{
        startAdornment: <InputAdornment position="start">$</InputAdornment>,
        ...(props.InputProps || {}),
      }}
    />
  );
}
