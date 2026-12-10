"use client";

import Image from "next/image";
import { usePwaInstall } from "@/hooks/use-pwa-install";
import { PWA_LABEL, type PwaAppVariant } from "@/lib/pwa";

export function VolunteerInstallBanner() {
  const { install, busy, showInstallUi, canInstall, message, iosHint } = usePwaInstall("volunteer");
  const copy = PWA_LABEL.volunteer;

  if (!showInstallUi) return null;

  return (
    <div className="pwa-install-banner" role="region" aria-label="Install AFLEX Volunteer app">
      <div className="pwa-install-banner-inner">
        <Image
          src="/icons/volunteer-192.png"
          alt=""
          width={44}
          height={44}
          className="pwa-install-icon"
        />
        <div className="pwa-install-copy">
          <strong>{copy.title}</strong>
          <span>{iosHint ? "Use Share → Add to Home Screen." : copy.hint}</span>
          {message ? <em className="pwa-install-msg">{message}</em> : null}
        </div>
        <button
          type="button"
          className="button button-primary pwa-install-btn"
          onClick={() => void install()}
          disabled={busy}
        >
          {busy ? "…" : copy.short}
        </button>
      </div>
    </div>
  );
}

export function AdminInstallButton({ compact = false }: { compact?: boolean }) {
  const { install, busy, installed, message, iosHint, showInstallUi } = usePwaInstall("admin");
  const copy = PWA_LABEL.admin;

  if (!showInstallUi && installed) {
    return (
      <div className="w-full px-3 py-1.5 rounded-[2px] text-xs border border-[#C9A84C]/30 bg-[#C9A84C]/10 text-[#C9A84C]">
        Admin app installed
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={() => void install()}
        disabled={busy}
        className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-[2px] text-xs font-sans text-white/90 hover:text-white bg-[#024696]/35 hover:bg-[#024696]/55 border border-[#C9A84C]/35 transition-colors cursor-pointer disabled:opacity-60"
        title={copy.hint}
      >
        <span className="flex items-center gap-2 min-w-0">
          <Image src="/icons/admin-192.png" alt="" width={18} height={18} className="rounded-[2px] shrink-0" />
          <span className="truncate">{compact ? copy.short : copy.title}</span>
        </span>
        <span className="font-mono text-[9px] text-[#C9A84C] uppercase shrink-0">
          {busy ? "…" : installed ? "Open" : "Install"}
        </span>
      </button>
      {(message || iosHint) && (
        <p className="px-1 text-[10px] leading-snug text-white/55">
          {message || (iosHint ? "iOS: Share → Add to Home Screen" : null)}
        </p>
      )}
    </div>
  );
}

/** Registers the correct manifest/SW for a surface without visible UI. */
export function PwaManifestBootstrap({ variant }: { variant: PwaAppVariant }) {
  usePwaInstall(variant);
  return null;
}
