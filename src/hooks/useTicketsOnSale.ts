"use client";

import { useEffect, useState } from "react";
import { TICKETS_HAVE_LAUNCHED, TICKETS_ON_SALE_AT } from "@/lib/conference";

const SALE_TIME = new Date(TICKETS_ON_SALE_AT).getTime();
// setTimeout cannot wait longer than ~24.8 days
const MAX_TIMEOUT = 2_147_483_647;

/**
 * Render live booking controls in the static HTML after the confirmed launch.
 * Before launch is confirmed, the browser still switches at the scheduled time.
 */
export function useTicketsOnSale(): boolean {
  const [onSale, setOnSale] = useState<boolean>(TICKETS_HAVE_LAUNCHED);

  useEffect(() => {
    if (TICKETS_HAVE_LAUNCHED) return;
    const remaining = SALE_TIME - Date.now();
    if (remaining <= 0) {
      setOnSale(true);
      return;
    }
    if (remaining > MAX_TIMEOUT) return;
    const timer = setTimeout(() => setOnSale(true), remaining);
    return () => clearTimeout(timer);
  }, []);

  return onSale;
}
