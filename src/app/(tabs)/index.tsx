import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import CategoryFilter from "../../components/CategoryFilter";
import ListingCard from "../../components/ListingCard";
import ScreenHeader from "../../components/ScreenHeader";
import { AuthContext } from "../../context/AuthContext";
import { ListingsContext } from "../../context/ListingsContext";
import { colors } from "../../theme";
import { CATEGORIES, Listing, Position } from "../../types";
import { getDistanceKm, getPosition } from "../../utils/location";

const STORAGE_KEY = "category-filter";
const VIEWS = ["Alles", "Beschikbaar", "Van mij"];

const Index = () => {
  const { listings, loading, error, reload } = useContext(ListingsContext);
  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>("Alle");
  const [filterLoaded, setFilterLoaded] = useState<boolean>(false);
  const [position, setPosition] = useState<Position | null>(null);
  const { session } = useContext(AuthContext);
  const [view, setView] = useState<string>("Alles");

  useEffect(() => {
    const loadFilter = async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored !== null) setCategory(stored);
      setFilterLoaded(true);
    };
    loadFilter();
  }, []);

  useEffect(() => {
    if (!filterLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, category);
  }, [category, filterLoaded]);

  useFocusEffect(
    useCallback(() => {
      const loadPosition = async () => {
        const current = await getPosition();
        if (current !== null) setPosition(current);
      };
      loadPosition();
    }, []),
  );

  const matchesView = (listing: Listing): boolean => {
    const isMine = listing.user_id === session?.user.id;
    if (view === "Beschikbaar") return !listing.sold && !isMine;
    if (view === "Van mij") return isMine;
    return true;
  };

  const filteredListings = listings.filter(
    (listing) =>
      listing.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "Alle" || listing.category === category) &&
      matchesView(listing),
  );

  const getDistance = (listing: Listing): number | undefined => {
    if (
      position === null ||
      listing.latitude === null ||
      listing.longitude === null
    ) {
      return undefined;
    }
    return getDistanceKm(position, {
      latitude: listing.latitude,
      longitude: listing.longitude,
    });
  };

  const sortedListings =
    position === null
      ? filteredListings
      : [...filteredListings].sort(
          (a, b) => (getDistance(a) ?? 99999) - (getDistance(b) ?? 99999),
        );

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Aanbod"
        buttonLabel="+ Nieuw"
        onButtonPress={() => router.push("/listings/new")}
      />
      <TextInput
        style={styles.search}
        placeholder="Zoek op titel"
        value={search}
        onChangeText={setSearch}
      />
      <CategoryFilter options={VIEWS} selected={view} onSelect={setView} />
      <CategoryFilter
        options={["Alle", ...CATEGORIES]}
        selected={category}
        onSelect={setCategory}
      />
      {error !== "" && <Text style={styles.error}>{error}</Text>}
      {loading && listings.length === 0 ? (
        <ActivityIndicator style={styles.message} color={colors.primary} />
      ) : (
        <FlatList
          data={sortedListings}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ListingCard
              listing={item}
              distance={getDistance(item)}
              onPress={() =>
                router.push({
                  pathname: "/listings/[id]",
                  params: { id: item.id },
                })
              }
            />
          )}
          refreshing={loading}
          onRefresh={reload}
          ListEmptyComponent={
            <Text style={styles.message}>Geen zoekertjes gevonden.</Text>
          }
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  search: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  list: {
    paddingTop: 16,
  },
  message: {
    textAlign: "center",
    marginTop: 32,
    fontSize: 14,
    color: colors.secondaryText,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    textAlign: "center",
    padding: 16,
  },
});

export default Index;
