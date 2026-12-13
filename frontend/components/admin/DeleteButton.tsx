"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { actionClass } from "./styles";

/** A delete button that asks once before acting. */
export function DeleteButton({ question, onConfirm }: { question: string; onConfirm: () => Promise<void> }) {
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!asking) {
    return (
      <button type="button" onClick={() => setAsking(true)} className={actionClass}>
        <Trash2 className="size-3.5" /> Delete
      </button>
    );
  }

  return (
    <span className="flex flex-wrap items-center gap-2">
      <span className="text-small text-fg-2">{question}</span>
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          await onConfirm();
          setBusy(false);
          setAsking(false);
        }}
        className={cn(actionClass, "border-accent-red-soft/50 text-accent-red-soft")}
      >
        Yes, delete
      </button>
      <button type="button" onClick={() => setAsking(false)} className={actionClass}>No</button>
    </span>
  );
}
