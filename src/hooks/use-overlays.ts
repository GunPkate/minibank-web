"use client";

import { createContext, useContext } from "react";

export interface TransferStart {
  fromAccount?: string;
  toAccount?: string;
  amount?: string;
}

interface Overlays {
  openTransfer: (start?: TransferStart) => void;
  openDetails: (transferId: string) => void;
  openAccountDialog: () => void;
}

export const OverlaysContext = createContext<Overlays | null>(null);

/** Opens the dialogs that sit on top of any page. */
export function useOverlays() {
  const overlays = useContext(OverlaysContext);
  if (!overlays) throw new Error("useOverlays needs an OverlaysProvider");
  return overlays;
}
