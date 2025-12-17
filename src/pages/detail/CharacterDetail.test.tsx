import { describe, it, vi, beforeEach, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CharacterDetail } from "./CharacterDetail";
import { useCharactersStore, useLocationStore } from "../../store";

vi.mock("../../store", () => ({
  useCharactersStore: vi.fn(),
  useLocationStore: vi.fn(),
}));

describe("CharacterDetail", () => {
  const mockClearCharacter = vi.fn();
  const mockSetLocation = vi.fn();
  const mockCharacter = {
    id: 1,
    name: "Rick Sanchez",
    status: "Alive",
    species: "Human",
    gender: "Male",
    type: "Scientist",
    image: "https://example.com/rick.png",
    location: { name: "Earth", url: "https://example.com/location/1" },
  };

  const mockLocation = {
    name: "Earth",
    type: "Planet",
    dimension: "Dimension C-137",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useCharactersStore).mockReturnValue({
      character: null,
      clearCharacter: mockClearCharacter,
    });
    vi.mocked(useLocationStore).mockReturnValue({
      location: null,
      loading: false,
      error: null,
      setLocation: mockSetLocation,
    });
  });

  it("should render character details correctly", () => {
    vi.mocked(useCharactersStore).mockReturnValue({
      character: mockCharacter,
      clearCharacter: mockClearCharacter,
    });

    vi.mocked(useLocationStore).mockReturnValue({
      location: mockLocation,
      setLocation: mockSetLocation,
    });

    render(<CharacterDetail />);

    expect(screen.getAllByText("Rick Sanchez").length).toBeGreaterThan(0);

    expect(screen.getByText("Earth")).toBeInTheDocument();
    expect(screen.getByText("Dimension C-137")).toBeInTheDocument();
  });

  it("should call clearCharacter when button back is clicked", () => {
    vi.mocked(useCharactersStore).mockReturnValue({
      character: mockCharacter,
      clearCharacter: mockClearCharacter,
    });

    render(<CharacterDetail />);

    const backButton = screen.getByRole("button", { name: /back to list/i });
    backButton.click();
    expect(mockClearCharacter).toHaveBeenCalled();
  });
});
