import useLocalStorage from "./useLocalStorage";

export default function useSavedProperties() {
  const [savedIds, setSavedIds] = useLocalStorage("savedProperties", []);

  const toggleSaved = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isSaved = (id) => savedIds.includes(id);

  return { savedIds, toggleSaved, isSaved };
}
