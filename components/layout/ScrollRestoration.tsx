"use client";

import { useEffect } from "react";

export default function ScrollRestoration() {
  useEffect(() => {
    try {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    } catch {
      // Ignore browsers that block history changes.
    }
  }, []);
  return null;
}
