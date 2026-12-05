import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { registerSW } from "virtual:pwa-register";

// Registra el service worker (la app abre sin conexión) y, cuando hay una
// versión nueva ya descargada, la ofrece con un aviso en vez de recargar sola.
let update = null;
let needsRefresh = false;
let notify = () => {};

export default function UpdateNotice() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(needsRefresh);

  useEffect(() => {
    notify = () => setVisible(true);
    // Una sola vez aunque React monte dos veces en desarrollo (StrictMode).
    update ??= registerSW({
      onNeedRefresh: () => {
        needsRefresh = true;
        notify();
      },
    });
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="animate-rise fixed inset-x-4 bottom-4 z-50 mx-auto flex w-fit items-center gap-3 rounded-xl border border-accent bg-surface py-2 pr-2 pl-4 text-sm shadow-xl"
    >
      <span>{t("update.message")}</span>
      <button
        type="button"
        onClick={() => update?.(true)}
        className="rounded-lg bg-accent px-3 py-1.5 font-medium text-white"
      >
        {t("update.action")}
      </button>
    </div>
  );
}
