import { create } from "zustand";

interface ModalStore {
  isOpen: boolean;
  title: string;
  message: string;
  type: "error" | "success" | "warning";
  showError: (title: string, message: string) => void;
  showSuccess: (title: string, message: string) => void;
  showWarning: (title: string, message: string) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  isOpen: false,
  title: "",
  message: "",
  type: "error",

  showError: (title, message) => {
    set({ isOpen: true, title, message, type: "error" });
  },

  showSuccess: (title, message) => {
    set({ isOpen: true, title, message, type: "success" });
  },

  showWarning: (title, message) => {
    set({ isOpen: true, title, message, type: "warning" });
  },

  closeModal: () => {
    set({ isOpen: false });
  },
}));
