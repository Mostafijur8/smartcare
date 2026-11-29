"use client";

import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

export function Dialog({ open, onOpenChange, title, children }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog className="ui-dialog" ref={dialogRef} aria-labelledby={titleId} onClose={() => onOpenChange(false)} onClick={(event) => { if (event.target === event.currentTarget) onOpenChange(false); }}><div className="ui-dialog-panel"><header><h2 id={titleId}>{title}</h2><button type="button" className="dialog-close" aria-label="Close dialog" onClick={() => onOpenChange(false)}><X size={18} /></button></header>{children}</div></dialog>;
}
