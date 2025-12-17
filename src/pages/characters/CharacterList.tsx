import { useEffect, useMemo, useCallback } from "react";
import { useCharactersStore } from "../../store";
import type { Character } from "../../types/characters";
import { Loading } from "../../components/loading/Loading";
import { Table } from "../../components/table/Table";
import { Pagination } from "../../components/table/Pagination";
import type { Columns } from "../../types/table";
import { Input } from "../../components/input/Input";
import { Select } from "../../components/select/Select";

export const CharacterList = () => {
  const {
    loading,
    characters,
    page,
    numPages,
    fetchCharacters,
    filterCharacters,
    nextPage,
    detailCharacter,
  } = useCharactersStore();

  useEffect(() => {
    if (characters.length === 0) {
      fetchCharacters();
    }
  }, []);

  const handleFilterNameChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      filterCharacters({ name: event.target.value });
    },
    [filterCharacters]
  );

  const handleFilterStatusChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      filterCharacters({
        status: event.target.value as "" | "Alive" | "Dead" | "unknown",
      });
    },
    [filterCharacters]
  );

  const columns: Columns<Character>[] = useMemo(
    () => [
      { key: "image", label: "Image" },
      { key: "name", label: "Name" },
      { key: "status", label: "Status" },
      { key: "species", label: "Species" },
      { key: "gender", label: "Gender" },
    ],
    []
  );

  const actions = useMemo(
    () => [
      {
        key: "view",
        label: "View",
        ariaLabel: "View Character Details",
        action: (item: Character) => {
          detailCharacter(item);
        },
      },
    ],
    [detailCharacter]
  );

  const options = useMemo(
    () => [
      { value: "", label: "All Statuses" },
      { value: "Alive", label: "Alive" },
      { value: "Dead", label: "Dead" },
      { value: "unknown", label: "Unknown" },
    ],
    []
  );

  return (
    <div className=" p-4 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Character List</h1>
      <div
        role="search"
        aria-label="Filter characters"
        className="flex gap-4 mb-4"
      >
        <label htmlFor="search-name" className="sr-only">
          Name Filter
        </label>
        <label htmlFor="search-status" className="sr-only">
          Status Filter
        </label>
        <Input
          name="name"
          id="search-name"
          ariaLabel="Filter by name"
          placeholder="Filter by name"
          onChange={handleFilterNameChange}
        />
        <Select
          options={options}
          name="status"
          id="search-status"
          ariaLabel="Filter by status"
          onChange={handleFilterStatusChange}
        />
      </div>

      <div className="flex flex-col gap-4">
        {loading ? (
          <Loading />
        ) : (
          <Table
            data={characters as Character[]}
            columns={columns}
            actions={actions}
          />
        )}
        <Pagination numPages={numPages} page={page} onPageChange={nextPage} />
      </div>
    </div>
  );
};
