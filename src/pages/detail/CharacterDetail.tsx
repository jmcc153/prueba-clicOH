import { useEffect } from "react";
import { Button } from "../../components/button/Button";
import { useCharactersStore, useLocationStore } from "../../store";
import { Loading } from "../../components/loading/Loading";

export const CharacterDetail = () => {
  const { character, clearCharacter } = useCharactersStore();
  const { location, setLocation } = useLocationStore();

  useEffect(() => {
    if (character?.location?.url) {
      setLocation(character.location.url);
    }
  }, [character, setLocation]);

  return (
    <main
      className="p-4 min-h-screen"
      role="main"
      aria-label="Character Details"
    >
      <Button
        ariaLabel="Back to List"
        onClick={clearCharacter}
        className="mb-4"
      >
        Back
      </Button>
      {character && (
        <article
          className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-blue-500 bg-white p-4 rounded-lg shadow-md"
          aria-label="Character detail card"
        >
          <section
            className="grid grid-cols-1 md:grid-cols-2 items-start md:border-r md:border-gray-200 md:pr-4 gap-4"
            aria-label="Character Information"
          >
            <div className="flex flex-col">
              <h1
                id="character-title"
                className="text-2xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2"
              >
                {character.name}
              </h1>
              <figure className="mt-4">
                <img
                  src={character.image}
                  alt={character.name}
                  loading="lazy"
                  decoding="async"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover"
                />
                <figcaption className="sr-only">{character.name}</figcaption>
              </figure>
            </div>
            <div
              className="flex flex-col md:pl-4"
              aria-label="Character attributes"
            >
              <dl className="space-y-3">
                <div className="border border-gray-200 bg-white rounded-md shadow-sm">
                  <div className="px-2 py-1">
                    <p className="font-semibold">Status</p>
                    <p className="text-gray-700">{character.status}</p>
                  </div>
                </div>
                <div className="border border-gray-200 bg-white rounded-md shadow-sm">
                  <div className="px-2 py-1">
                    <p className="font-semibold">Species</p>
                    <p className="text-gray-700">{character.species}</p>
                  </div>
                </div>
                <div className="border border-gray-200 bg-white rounded-md shadow-sm">
                  <div className="px-2 py-1">
                    <p className="font-semibold">Gender</p>
                    <p className="text-gray-700">{character.gender}</p>
                  </div>
                </div>
                <div className="border border-gray-200 bg-white rounded-md shadow-sm">
                  <div className="px-2 py-1">
                    <p className="font-semibold">Origin</p>
                    <p className="text-gray-700">
                      {character.type || "Unknown"}
                    </p>
                  </div>
                </div>
              </dl>
            </div>
          </section>
          <section className="md:pl-4" aria-label="Location Details">
            <h2
              id="location-title"
              className="text-2xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2"
            >
              Location Details
            </h2>
            {location ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 items-start gap-4"
                aria-label="Location attributes"
              >
                <dl className="space-y-3">
                  <div className="border border-gray-200 bg-white rounded-md shadow-sm">
                    <div className="px-2 py-1">
                      <p className="font-semibold">Name</p>
                      <p className="text-gray-700">{location.name}</p>
                    </div>
                  </div>
                  <div className="border border-gray-200 bg-white rounded-md shadow-sm">
                    <div className="px-2 py-1">
                      <p className="font-semibold">Type</p>
                      <p className="text-gray-700">{location.type}</p>
                    </div>
                  </div>
                  <div className="border border-gray-200 bg-white rounded-md shadow-sm">
                    <div className="px-2 py-1">
                      <p className="font-semibold">Dimension</p>
                      <p className="text-gray-700">{location.dimension}</p>
                    </div>
                  </div>
                </dl>
              </div>
            ) : (
              <Loading />
            )}
          </section>
        </article>
      )}
    </main>
  );
};
