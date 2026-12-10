"use client";

import { useCallback, useEffect, useState } from "react";
import { isStandaloneDisplay, type PwaAppVariant, PWA_MANIFEST } from "@/lib/pwa";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function usePwaInstall(variant: PwaAppVariant) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [canInstall, setCanInstall] = useState(false);
  const [iosHint, setIosHint] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Ensure the correct manifest is linked for this surface.
    let link = document.querySelector<HTMLLinkElement>('link[rel="manifest"][data-aflex-pwa]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "manifest";
      link.dataset.aflexPwa = "true";
      document.head.appendChild(link);
    }
    link.href = PWA_MANIFEST[variant];

    // Theme color for install chrome
    let theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"][data-aflex-pwa]');
    if (!theme) {
      theme = document.createElement("meta");
      theme.name = "theme-color";
      theme.dataset.aflexPwa = "true";
      document.head.appendChild(theme);
    }
    theme.content = variant === "admin" ? "#021024" : "#1e73be";

    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js").catch(() => {
        /* ignore offline registration failures in dev */
      });
    }

    const standalone = isStandaloneDisplay();
    setInstalled(standalone);

    const isIos =
      /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setIosHint(isIos && !standalone);

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
      setCanInstall(true);
    };
    const onInstalled = () => {
      setInstalled(true);
      setCanInstall(false);
      setDeferred(null);
      setMessage("App installed.");
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [variant]);

  const install = useCallback(async () => {
    setMessage(null);
    if (installed) {
      setMessage("Already running as an installed app.");
      return;
    }
    if (!deferred) {
      if (iosHint) {
        setMessage("On iPhone/iPad: Share → Add to Home Screen.");
        return;
      }
      setMessage("Install is not available in this browser yet. Try Chrome/Edge, or open the site over HTTPS.");
      return;
    }
    setBusy(true);
    try {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
        setCanInstall(false);
        setMessage("Installing…");
      } else {
        setMessage("Install dismissed.");
      }
      setDeferred(null);
    } catch {
      setMessage("Could not open the install prompt.");
    } finally {
      setBusy(false);
    }
  }, [deferred, installed, iosHint]);

  return {
    install,
    busy,
    installed,
    canInstall: canInstall || iosHint,
    iosHint,
    message,
    showInstallUi: !installed,
  };
}
