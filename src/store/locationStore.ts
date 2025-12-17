import { create } from "zustand";
import { fetchLocationById } from "../services/rickAndMorty.service";
import type { Location } from "../types/locations";
import { useModalStore } from "./modalStore";

interface LocationStore {
  location: Location | null;
  loading: boolean;
  error: string | null;
  setLocation: (url: string) => Promise<void>;
}

const initialState = {
  location: null,
  loading: false,
  error: null,
};

export const useLocationStore = create<LocationStore>((set) => ({
  ...initialState,
  setLocation: async (url: string) => {
    set({ loading: true, error: null });
    try {
      const data = await fetchLocationById(url);
      set({ location: data, loading: false });
    } catch (error) {
      const errorMessage = (error as Error).message;
      set({ error: errorMessage, loading: false });
      useModalStore.getState().showError(
        "Failed to Load Location",
        errorMessage || "Unable to fetch location details. Please try again later."
      );
    }
  },
}));
