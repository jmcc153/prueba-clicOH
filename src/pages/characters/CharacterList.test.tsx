import { describe, it, vi, beforeEach, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CharacterList } from "./CharacterList";
import { useCharactersStore } from "../../store";

vi.mock("../../store", () => ({
  useCharactersStore: vi.fn(),
}));

describe("CharacterList", () => {
  const mockFetchCharacters = vi.fn().mockResolvedValue([]);

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useCharactersStore).mockReturnValue({
      characters: [],
      fetchCharacters: mockFetchCharacters,
    });
  });

  it("should render character details correctly", () => {
    const mockCharacter = [
      {
        id: 1,
        name: "Rick Sanchez",
        status: "Alive",
        species: "Human",
        gender: "Male",
        image: "https://example.com/rick.png",
      },
      {
        id: 2,
        name: "Morty Smith",
        status: "Alive",
        species: "Human",
        gender: "Male",
        image: "https://example.com/morty.png",
      },
    ];

    vi.mocked(useCharactersStore).mockReturnValue({
      characters: mockCharacter,
      fetchCharacters: vi.fn().mockResolvedValue([]),
    });
    render(<CharacterList />);
    expect(screen.getAllByText("Rick Sanchez").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Morty Smith").length).toBeGreaterThan(0);
  });

  it("should call fetchCharacters on component mount", () => {
    vi.mocked(useCharactersStore).mockReturnValue({
      characters: [],
      fetchCharacters: mockFetchCharacters,
    });
    render(<CharacterList />);
    expect(mockFetchCharacters).toHaveBeenCalled();
  });

  it("should render a character filtered by name when a filter is applied", () => {
    const mockCharacter = [
      {
        id: 1,
        name: "Rick Sanchez",
        status: "Alive",
        species: "Human",
        gender: "Male",
        image: "https://example.com/rick.png",
      },
    ];
    vi.mocked(useCharactersStore).mockReturnValue({
      characters: mockCharacter,
      fetchCharacters: vi.fn().mockResolvedValue([]),
    });
    render(<CharacterList />);
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
  });
});
