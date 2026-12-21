import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Listing } from "../types";
import FavoriteButton from "./FavoriteButton";

interface ListingCardProps {
  listing: Listing;
  onPress: () => void;
  distance?: number;
}

const ListingCard = ({ listing, onPress, distance }: ListingCardProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {listing.photo_url !== null && (
        <Image source={{ uri: listing.photo_url }} style={styles.photo} />
      )}
      <View style={styles.info}>
        <Text style={styles.title}>{listing.title}</Text>
        <Text style={styles.category}>{listing.category}</Text>
        {distance !== undefined && (
          <Text style={styles.category}>{distance.toFixed(1)} km</Text>
        )}
        {listing.sold && <Text style={styles.sold}>Verkocht</Text>}
      </View>
      <Text style={styles.price}>
        {listing.price === null ? "Gratis" : `€ ${listing.price}`}
      </Text>
      <FavoriteButton listingId={listing.id} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
  },
  photo: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  category: {
    color: "gray",
    marginTop: 4,
  },
  sold: {
    color: "red",
    fontWeight: "bold",
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 12,
  },
});

export default ListingCard;
