import { createContext, useContext, useMemo, useState } from "react";

const FavoritesContext = createContext(null);

function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem("worldExplorerFavorites")) || {
      countries: [],
      meals: [],
      attractions: [],
      restaurants: [],
      hotels: [],
    };
  } catch {
    return { countries: [], meals: [], attractions: [], restaurants: [], hotels: [] };
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readFavorites);

  const persist = (next) => {
    localStorage.setItem("worldExplorerFavorites", JSON.stringify(next));
    setFavorites(next);
  };

  const toggleFavorite = (type, item) => {
    const id = item.id || item.name;
    const current = favorites[type] || [];
    const exists = current.some((entry) => (entry.id || entry.name) === id);
    persist({
      ...favorites,
      [type]: exists ? current.filter((entry) => (entry.id || entry.name) !== id) : [...current, item],
    });
  };

  const isFavorite = (type, id) => (favorites[type] || []).some((entry) => (entry.id || entry.name) === id);

  const value = useMemo(() => ({ favorites, toggleFavorite, isFavorite }), [favorites]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used inside FavoritesProvider");
  return context;
}
