import Modal from "./Modal";

export default function ConfirmDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  message,
  cancelLabel,
  confirmLabel,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={confirmLabel}>
      <p className="text-sm text-text-secondary leading-relaxed">{message}</p>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="border-2 border-border-color shadow-sm rounded-sm bg-bg-input px-4 py-1.5 text-sm font-bold text-text-primary cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color"
        >
          {cancelLabel}
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="border-2 border-danger-color shadow-[2px_2px_0px_0px_var(--danger-color)] rounded-sm bg-danger-color px-4 py-1.5 text-sm font-bold text-white cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
