export interface FavoriteMessage {
  id: string;
  subject: string;
  subjectTitle: string;
  question: string;
  answer: string;
  savedAt: string;
}

const FAVORITES_KEY = "eduai_favorites";

export const getFavorites = (): FavoriteMessage[] => {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addFavorite = (fav: Omit<FavoriteMessage, "id" | "savedAt">) => {
  const favorites = getFavorites();
  const newFav: FavoriteMessage = {
    ...fav,
    id: Date.now().toString(),
    savedAt: new Date().toISOString(),
  };
  favorites.unshift(newFav);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  return newFav;
};

export const removeFavorite = (id: string) => {
  const favorites = getFavorites().filter((f) => f.id !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
};

export const isFavorite = (answerId: string): boolean => {
  return getFavorites().some((f) => f.id === answerId);
};
