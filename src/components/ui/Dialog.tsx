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
  return <dialog className="ui-dialog [width:min(calc(100%_-_32px),520px)] [max-width:none] [padding:0] [border:1px_solid_#dfe9e5] [border-radius:16px] [background:white] [color:#294d46] [box-shadow:0_30px_100px_#102e2a40] [&::backdrop]:[background:#173e3966] [&::backdrop]:[backdrop-filter:blur(3px)]" ref={dialogRef} aria-labelledby={titleId} onClose={() => onOpenChange(false)} onClick={(event) => { if (event.target === event.currentTarget) onOpenChange(false); }}><div className="ui-dialog-panel [padding:25px] [&_>_header]:[display:flex] [&_>_header]:[align-items:center] [&_>_header]:[justify-content:space-between] [&_>_header]:[gap:15px] [&_>_header]:[padding-bottom:15px] [&_>_header]:[border-bottom:1px_solid_#e8efec] [&_h2]:[margin:0] [&_h2]:[font-size:18px]"><header><h2 id={titleId}>{title}</h2><button type="button" className="dialog-close [width:33px] [height:33px] [display:grid] [place-items:center] [border:0] [border-radius:8px] [background:#f0f6f3] [color:#55756c] [cursor:pointer]" aria-label="Close dialog" onClick={() => onOpenChange(false)}><X size={18} /></button></header>{children}</div></dialog>;
}
