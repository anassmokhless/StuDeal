import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { AuthContext } from "./AuthContext";

interface IFavoritesContext {
  favorites: number[];
  toggleFavorite: (listingId: number) => void;
}

export const FavoritesContext = createContext<IFavoritesContext>({
  favorites: [],
  toggleFavorite: () => {},
});

const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useContext(AuthContext);
  const [favorites, setFavorites] = useState<number[]>([]);

  const userId = session?.user.id;

  useEffect(() => {
    const loadFavorites = async () => {
      if (userId === undefined) {
        setFavorites([]);
        return;
      }
      const stored = await AsyncStorage.getItem(`favorites-${userId}`);
      setFavorites(stored === null ? [] : JSON.parse(stored));
    };
    loadFavorites();
  }, [userId]);

  const toggleFavorite = (listingId: number) => {
    const updated = favorites.includes(listingId)
      ? favorites.filter((id) => id !== listingId)
      : [...favorites, listingId];
    setFavorites(updated);
    AsyncStorage.setItem(`favorites-${userId}`, JSON.stringify(updated));
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites: favorites, toggleFavorite: toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesProvider;
