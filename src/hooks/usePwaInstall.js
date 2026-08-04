import { useCallback, useEffect, useMemo, useState } from "react";

function detectStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)")?.matches ||
    window.navigator.standalone === true
  );
}

function detectIos() {
  if (typeof window === "undefined") return false;
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => detectStandalone());
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    setIsIos(detectIos());
    setIsInstalled(detectStandalone());

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const canInstall = useMemo(
    () => !isInstalled && (!!deferredPrompt || isIos),
    [deferredPrompt, isInstalled, isIos]
  );

  const installHint = useMemo(() => {
    if (deferredPrompt) return "Instala la app para abrirla desde el escritorio o el teléfono.";
    if (isIos) return 'En Safari usa "Compartir" y luego "Agregar a pantalla de inicio".';
    return "La app ya está instalada.";
  }, [deferredPrompt, isIos]);

  const install = useCallback(async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => null);
      setDeferredPrompt(null);
      return;
    }

    if (isIos) {
      window.alert('Para instalar la app en iPhone o iPad, abre Compartir y elige "Agregar a pantalla de inicio".');
    }
  }, [deferredPrompt, isIos]);

  return {
    canInstall,
    install,
    installHint,
    isInstalled,
  };
}
