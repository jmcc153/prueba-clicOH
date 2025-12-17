import { Loading } from "./components/loading/Loading";
import { CharacterList } from "./pages/characters/CharacterList";
import { useCharactersStore } from "./store";
import { useModalStore } from "./store/modalStore";
import { lazy, Suspense } from "react";

const Modal = lazy(() =>
  import("./components/modal/Modal").then((module) => ({
    default: module.Modal,
  }))
);
const CharacterDetail = lazy(() =>
  import("./pages/detail/CharacterDetail").then((module) => ({
    default: module.CharacterDetail,
  }))
);

function App() {
  const { character } = useCharactersStore();
  const { isOpen, title, message, type, closeModal } = useModalStore();

  return (
    <div className="bg-gray-100 min-h-screen">
      {character ? (
        <Suspense fallback={<Loading />}>
          <CharacterDetail />
        </Suspense>
      ) : (
        <CharacterList />
      )}

      <Suspense fallback={<Loading />}>
        <Modal
          isOpen={isOpen}
          onClose={closeModal}
          title={title}
          message={message}
          type={type}
        />
      </Suspense>
    </div>
  );
}

export default App;
