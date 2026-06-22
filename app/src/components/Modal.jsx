import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/**
 * Reusable Neo-Brutalist modal.
 *
 * Props:
 *  - isOpen    {boolean}   – controls visibility
 *  - onClose   {function}  – called on backdrop click or ESC
 *  - title     {string}    – header title (optional)
 *  - children  {ReactNode} – modal body
 *  - maxWidth  {string}    – Tailwind max-w-* class, default "max-w-md"
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "max-w-md",
}) {
  // Close on ESC key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    // Backdrop
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      aria-label={title}
    >
      {/* Dim overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div
        className={`
          relative z-10 w-full ${maxWidth}
          bg-bg-card border-[3px] border-border-color
          shadow-[6px_6px_0px_0px_var(--shadow-color)]
          rounded
          flex flex-col
          animate-modal-in
        `}
      >
        {/* Header */}
        {(title || true) && (
          <div className="flex items-center justify-between px-6 py-4 border-b-[3px] border-border-color">
            <span className="font-heading font-extrabold text-lg text-text-primary">
              {title}
            </span>
            <button
              onClick={onClose}
              className="
                w-8 h-8 flex items-center justify-center rounded
                border-2 border-border-color
                text-text-secondary hover:text-text-primary
                bg-bg-input hover:bg-bg-sidebar
                shadow-[2px_2px_0px_0px_var(--shadow-color)]
                transition-all duration-100
                hover:-translate-x-0.5 hover:-translate-y-0.5
                active:translate-x-0.5 active:translate-y-0.5
                active:shadow-[1px_1px_0px_0px_var(--shadow-color)]
                cursor-pointer
              "
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-4">{children}</div>
      </div>
    </div>,
    document.body
  );
}
