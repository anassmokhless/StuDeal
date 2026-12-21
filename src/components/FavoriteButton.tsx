import { useContext } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { FavoritesContext } from "../context/FavoritesContext";

interface FavoriteButtonProps {
  listingId: number;
}

const FavoriteButton = ({ listingId }: FavoriteButtonProps) => {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favorites.includes(listingId);

  return (
    <Pressable onPress={() => toggleFavorite(listingId)} hitSlop={12}>
      <Text style={[styles.heart, isFavorite && styles.active]}>
        {isFavorite ? "♥" : "♡"}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  heart: {
    fontSize: 26,
    color: "gray",
  },
  active: {
    color: "red",
  },
});

export default FavoriteButton;
