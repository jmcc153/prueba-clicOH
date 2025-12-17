import type { Filters } from "../types/characters";

const BASE_URL = "https://rickandmortyapi.com/api";

interface CharacterRequestParams {
  page?: number;
  filters?: Partial<Filters>;
}
export const fetchCharacters = async ({
  page = 1,
  filters,
}: CharacterRequestParams) => {
  const queryParams = new URLSearchParams();
  queryParams.append("page", page.toString());
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        queryParams.append(key, value);
      }
    });
  }
  const response = await fetch(
    `${BASE_URL}/character?${queryParams.toString()}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch characters");
  }
  return response.json();
};

export const fetchLocationById = async (url: string) => {
  if (!url) {
    throw new Error("Invalid location URL");
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch locations");
  }
  return response.json();
};
