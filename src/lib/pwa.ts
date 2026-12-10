export type PwaAppVariant = "volunteer" | "admin";

export const PWA_MANIFEST: Record<PwaAppVariant, string> = {
  volunteer: "/manifests/volunteer.webmanifest",
  admin: "/manifests/admin.webmanifest",
};

export const PWA_LABEL: Record<PwaAppVariant, { title: string; short: string; hint: string }> = {
  volunteer: {
    title: "Install AFLEX Volunteer",
    short: "Install app",
    hint: "Add the public AFLEX portal to your home screen for quick volunteer access.",
  },
  admin: {
    title: "Install AFLEX Admin",
    short: "Install Admin App",
    hint: "Install the CMS console as a desktop/mobile application with the admin icon.",
  },
};

export function isStandaloneDisplay(): boolean {
  if (typeof window === "undefined") return false;
  const media = window.matchMedia("(display-mode: standalone)").matches;
  const iosStandalone = "standalone" in window.navigator && Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
  return media || iosStandalone;
}
