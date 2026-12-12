"use client";

import { useEffect } from "react";

// Registers the offline page. Production only, so it never affects development.
export default function OfflineSupport() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
  }, []);
  return null;
}
