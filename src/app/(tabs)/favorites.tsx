import { router } from "expo-router";
import { useContext } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import ListingCard from "../../components/ListingCard";
import ScreenHeader from "../../components/ScreenHeader";
import { FavoritesContext } from "../../context/FavoritesContext";
import { ListingsContext } from "../../context/ListingsContext";
import { colors } from "../../theme";

const Favorites = () => {
  const { listings } = useContext(ListingsContext);
  const { favorites } = useContext(FavoritesContext);

  const favoriteListings = listings.filter((listing) =>
    favorites.includes(listing.id),
  );

  return (
    <View style={styles.container}>
      <ScreenHeader title="Favorieten" />
      <FlatList
        data={favoriteListings}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ListingCard
            listing={item}
            onPress={() =>
              router.push({
                pathname: "/listings/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.message}>Je hebt nog geen favorieten.</Text>
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
});

export default Favorites;
