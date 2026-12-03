import React, { createContext, useCallback, useContext, useState } from "react";
import { Alert, Snackbar } from "@mui/material";

const NotifyContext = createContext(() => {});

// Uso: const notify = useNotify(); notify("Guardado", "success");
export function NotifyProvider({ children }) {
  const [state, setState] = useState({ open: false, message: "", severity: "success", key: 0 });

  const notify = useCallback((message, severity = "success") => {
    setState({ open: true, message, severity, key: Date.now() });
  }, []);

  const handleClose = (_, reason) => {
    if (reason === "clickaway") return;
    setState((s) => ({ ...s, open: false }));
  };

  return (
    <NotifyContext.Provider value={notify}>
      {children}
      <Snackbar
        key={state.key}
        open={state.open}
        autoHideDuration={state.severity === "error" ? 6000 : 3500}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleClose} severity={state.severity} variant="filled" sx={{ width: "100%" }}>
          {state.message}
        </Alert>
      </Snackbar>
    </NotifyContext.Provider>
  );
}

export const useNotify = () => useContext(NotifyContext);
