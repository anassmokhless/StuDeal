import { router, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import FavoriteButton from "../../components/FavoriteButton";
import { AuthContext } from "../../context/AuthContext";
import { ListingsContext } from "../../context/ListingsContext";
import { deleteListing, markAsSold } from "../../lib/listings";
import { colors } from "../../theme";

const ListingDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useContext(AuthContext);
  const { listings, reload } = useContext(ListingsContext);

  const listing = listings.find((item) => item.id === Number(id));

  if (listing === undefined) {
    return (
      <View style={styles.container}>
        <Text style={styles.body}>Zoekertje niet gevonden.</Text>
      </View>
    );
  }

  const isOwner = listing.user_id === session?.user.id;

  const onMarkAsSold = async () => {
    try {
      await markAsSold(listing.id);
      await reload();
    } catch (e) {
      Alert.alert("Fout", e instanceof Error ? e.message : "Er ging iets mis.");
    }
  };

  const onDelete = async () => {
    try {
      await deleteListing(listing);
      await reload();
      router.back();
    } catch (e) {
      Alert.alert("Fout", e instanceof Error ? e.message : "Er ging iets mis.");
    }
  };

  const confirmDelete = () => {
    Alert.alert("Zoekertje verwijderen", "Ben je zeker?", [
      { text: "Annuleren", style: "cancel" },
      { text: "Verwijderen", style: "destructive", onPress: onDelete },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {listing.photo_url !== null ? (
        <Image source={{ uri: listing.photo_url }} style={styles.photo} />
      ) : (
        <View style={styles.photo} />
      )}
      <View style={styles.row}>
        <Text style={styles.title}>{listing.title}</Text>
        <FavoriteButton listingId={listing.id} />
      </View>
      <View style={styles.row}>
        <Text style={styles.price}>
          {listing.price === null
            ? "Gratis"
            : `€ ${listing.price.toFixed(2).replace(".", ",")}`}
        </Text>
        {listing.sold && <Text style={styles.sold}>Verkocht</Text>}
      </View>

      <Text style={styles.label}>Categorie</Text>
      <Text style={styles.body}>{listing.category}</Text>
      <Text style={styles.label}>Beschrijving</Text>
      <Text style={styles.body}>{listing.description}</Text>
      <Text style={styles.label}>Verkoper</Text>
      <Text style={styles.body}>{listing.seller_name}</Text>
      <Text style={styles.contact} selectable>
        {listing.seller_contact}
      </Text>

      <View style={styles.buttons}>
        {!isOwner && !listing.sold && (
          <Button
            title="Ophaalafspraak plannen"
            color={colors.primary}
            onPress={() =>
              router.push({
                pathname: "/appointment",
                params: { listingId: listing.id },
              })
            }
          />
        )}
        {isOwner && !listing.sold && (
          <Button
            title="Markeer als verkocht"
            color={colors.primary}
            onPress={onMarkAsSold}
          />
        )}
        {isOwner && (
          <Button
            title="Verwijderen"
            color={colors.danger}
            onPress={confirmDelete}
          />
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  photo: {
    width: "100%",
    height: 240,
    borderRadius: 12,
    backgroundColor: colors.border,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },
  sold: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.danger,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginTop: 20,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  contact: {
    fontSize: 15,
    color: colors.secondaryText,
  },
  buttons: {
    marginTop: 32,
    gap: 12,
  },
});

export default ListingDetail;
