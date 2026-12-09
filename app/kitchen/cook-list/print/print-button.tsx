"use client";

import { PrintButton } from "@/app/admin/orders/print/print-button";

/** Same button as the admin's print views, so it also works on the iPhone. */
export function CookDayPrintButton() {
  return <PrintButton label="Print cook day" fileName="palate-cook-day.pdf" />;
}
