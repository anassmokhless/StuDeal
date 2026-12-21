import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme";
import { Listing } from "../types";
import FavoriteButton from "./FavoriteButton";

interface ListingCardProps {
  listing: Listing;
  onPress: () => void;
  distance?: number;
}

const ListingCard = ({ listing, onPress, distance }: ListingCardProps) => {
  const details =
    distance === undefined
      ? listing.category
      : `${listing.category} · ${distance.toFixed(1)} km`;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {listing.photo_url !== null ? (
        <Image source={{ uri: listing.photo_url }} style={styles.photo} />
      ) : (
        <View style={styles.photo} />
      )}
      <View style={styles.info}>
        <Text style={styles.title}>{listing.title}</Text>
        <Text style={styles.details}>{details}</Text>
        {listing.sold && <Text style={styles.sold}>Verkocht</Text>}
      </View>
      <View style={styles.side}>
        <Text style={styles.price}>
          {listing.price === null
            ? "Gratis"
            : `€ ${listing.price.toFixed(2).replace(".", ",")}`}
        </Text>
        <FavoriteButton listingId={listing.id} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  photo: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: colors.border,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  details: {
    fontSize: 13,
    color: colors.secondaryText,
    marginTop: 4,
  },
  sold: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.danger,
    marginTop: 4,
  },
  side: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
});

export default ListingCard;
