"use client";

import { useLocalStorage } from "./useLocalStorage";

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    "currency-favorites",
    []
  );

  const toggleFavorite = (currencyCode: string) => {
    setFavorites((prev) => {
      if (prev.includes(currencyCode)) {
        return prev.filter((code) => code !== currencyCode);
      } else {
        return [...prev, currencyCode];
      }
    });
  };

  const isFavorite = (currencyCode: string): boolean => {
    return favorites.includes(currencyCode);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}
