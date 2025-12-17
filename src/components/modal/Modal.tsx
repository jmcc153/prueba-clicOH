import { useEffect } from "react";
import { Button } from "../button/Button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: "error" | "success" | "warning";
}

export const Modal = ({
  isOpen,
  onClose,
  title,
  message,
  type = "error",
}: ModalProps) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const colors = {
    error: "bg-red-50 border-red-500 text-red-800",
    success: "bg-green-50 border-green-500 text-green-800",
    warning: "bg-yellow-50 border-yellow-500 text-yellow-800",
  };
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`bg-white rounded-lg shadow-2xl max-w-md w-full border-l-4 ${colors[type]}`}
      >
        <div className="p-4 sm:p-6">
          <h2 className="text-lg font-bold mb-2">{title}</h2>
          <p className="text-sm text-gray-700 mb-4">{message}</p>
          <Button
            onClick={onClose}
            ariaLabel="Close modal"
            className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};
