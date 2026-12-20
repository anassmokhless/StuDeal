import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { getListings } from "../lib/listings";
import { Listing } from "../types";
import { AuthContext } from "./AuthContext";

interface IListingsContext {
  listings: Listing[];
  loading: boolean;
  error: string;
  reload: () => Promise<void>;
}

export const ListingsContext = createContext<IListingsContext>({
  listings: [],
  loading: true,
  error: "",
  reload: async () => {},
});

const ListingsProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useContext(AuthContext);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const reload = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getListings();
      setListings(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Er ging iets mis.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session === null) return;
    const loadListings = async () => {
      await reload();
    };
    loadListings();
  }, [session]);

  return (
    <ListingsContext.Provider
      value={{
        listings: listings,
        loading: loading,
        error: error,
        reload: reload,
      }}
    >
      {children}
    </ListingsContext.Provider>
  );
};

export default ListingsProvider;
