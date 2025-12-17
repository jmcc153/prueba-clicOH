import { create } from "zustand";
import type { Character, Filters } from "../types/characters";
import { fetchCharacters } from "../services/rickAndMorty.service";
import { useModalStore } from "./modalStore";

interface CharactersStore {
  characters: Character[];
  character: Character | null;
  page: number;
  loading: boolean;
  error: string | null;
  errorFilter: string | null;
  numPages: number;
  currentFilters: Partial<Filters>;
  fetchCharacters: () => Promise<void>;
  nextPage: (page: number) => Promise<void>;
  filterCharacters: (filters: Partial<Filters>) => Promise<void>;
  detailCharacter: (item: Character) => Promise<void>;
  clearCharacter: () => void;
}

const initialState = {
  characters: [],
  character: null,
  currentFilters: {},
  page: 1,
  numPages: 0,
  loading: false,
  error: null,
  errorFilter: null,
};

export const useCharactersStore = create<CharactersStore>((set, get) => ({
  ...initialState,
  fetchCharacters: async () => {
    set({ loading: true, error: null });
    try {
      const data = await fetchCharacters({ filters: {} });
      set({
        numPages: data.info.pages,
        characters: data.results,
        loading: false,
      });
    } catch (error) {
      const errorMessage = (error as Error).message;
      set({ error: errorMessage, loading: false });
      useModalStore
        .getState()
        .showError(
          "Failed to Load Characters",
          errorMessage || "Unable to fetch characters. Please try again later."
        );
    }
  },

  nextPage: async (page: number) => {
    const { currentFilters } = get();
    set({ loading: true, error: null, page });
    try {
      const data = await fetchCharacters({ page, filters: currentFilters });
      set({ characters: data.results, loading: false });
    } catch (error) {
      const errorMessage = (error as Error).message;
      set({ error: errorMessage, loading: false });
    }
  },

  filterCharacters: async (filters: Partial<Filters>) => {
    const { currentFilters } = get();
    const newFilters = { ...currentFilters, ...filters };
    set({ loading: true, error: null, currentFilters: newFilters });
    try {
      const data = await fetchCharacters({ filters: newFilters });
      set({
        numPages: data.info.pages || 1,
        characters: data.results,
        loading: false,
      });
    } catch (error) {
      const errorMessage = (error as Error).message;
      set({ errorFilter: errorMessage, loading: false, characters: [], numPages: 1 });
    }
  },

  detailCharacter: async (item: Character) => {
    set({ loading: true, error: null });
    set({ character: item, loading: false });
  },

  clearCharacter: () => {
    set({ character: null });
  },
}));
