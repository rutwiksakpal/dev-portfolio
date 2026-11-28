import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, PlusCircle, X } from "lucide-react";
import { LeadForm } from "./LeadForm";

/**
 * Lead-capture popup. Centered modal on desktop, bottom sheet on mobile.
 * Radix provides the focus trap, Escape handling, scroll lock, and portal.
 */
export function LeadDialog({
  open,
  source,
  onOpenChange,
}: {
  open: boolean;
  source: string;
  onOpenChange: (open: boolean) => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [submitted, setSubmitted] = useState(false);

  // After a successful submission, give the visitor a moment to read the
  // confirmation, then close the popup on its own.
  function handleSuccess() {
    setSubmitted(true);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => onOpenChange(false), 4000);
  }

  useEffect(() => {
    if (open) setSubmitted(false);
    else window.clearTimeout(closeTimer.current);
    return () => window.clearTimeout(closeTimer.current);
  }, [open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="lead-overlay" />
        <DialogPrimitive.Content
          ref={contentRef}
          className="lead-dialog"
          tabIndex={-1}
          // Don't auto-focus an input on open — on mobile that would throw the
          // keyboard over the popup before the visitor has read it.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            contentRef.current?.focus();
          }}
        >
          <DialogPrimitive.Close className="lead-close" aria-label="Close popup">
            <X size={20} />
          </DialogPrimitive.Close>
          <p className="lead-eyebrow">
            <PlusCircle size={15} strokeWidth={1.5} aria-hidden="true" /> Let's connect
          </p>
          <DialogPrimitive.Title className="lead-title">
            Have something in mind? Let's make it happen.
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="lead-subtitle">
            Tell me about your project — I'll get back to you as soon as I can.
          </DialogPrimitive.Description>
          <LeadForm source={source} compact onSuccess={handleSuccess} />
          {!submitted && (
            <a className="lead-skip" href="#work" onClick={() => onOpenChange(false)}>
              See my work first <ArrowUpRight size={15} />
            </a>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
