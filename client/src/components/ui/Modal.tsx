import { useEffect, useRef, useId, type ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  isDismissible?: boolean;
}

export function Modal({
  isOpen,
  title,
  onClose,
  children,
  isDismissible = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();

        if (isDismissible) {
          onClose();
        }
      }}
      onClose={() => {
        if (isOpen) onClose();
      }}
      className="fixed inset-0 m-auto
        w-[calc(100%-2rem)] max-w-md
        max-h-[calc(100dvh-2rem)] overflow-y-auto
        rounded-xl border border-slate-200
        bg-white p-6 shadow-xl
        backdrop:bg-slate-900/50"
    >
      <h2
        id={titleId}
        className="text-lg font-semibold text-slate-900"
      >
        {title}
      </h2>

      <div className="mt-4">
        {children}
      </div>
    </dialog>
  );
}