"use client";

import { usePreferences } from "./site-preferences";

export function Logo({ onClick, light = true }: { onClick?: () => void; light?: boolean }) {
  const { t } = usePreferences();

  return (
    <button className={`logo ${light ? "logo--light" : "logo--dark"}`} onClick={onClick} aria-label={t("backHome")}>
      <span className="logo__monogram" aria-hidden="true">
        <span>O</span><i />
      </span>
      <span className="logo__type">
        <strong>OLFA</strong>
        <small>CRÉATION</small>
      </span>
    </button>
  );
}
