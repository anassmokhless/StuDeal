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

const ListingDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useContext(AuthContext);
  const { listings, reload } = useContext(ListingsContext);

  const listing = listings.find((item) => item.id === Number(id));

  if (listing === undefined) {
    return (
      <View style={styles.container}>
        <Text>Zoekertje niet gevonden.</Text>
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
      await deleteListing(listing.id);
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
      {listing.photo_url !== null && (
        <Image source={{ uri: listing.photo_url }} style={styles.photo} />
      )}
      <Text style={styles.title}>{listing.title}</Text>
      <FavoriteButton listingId={listing.id} />
      <Text style={styles.price}>
        {listing.price === null ? "Gratis" : `€ ${listing.price}`}
      </Text>
      {listing.sold && <Text style={styles.sold}>Verkocht</Text>}
      <Text style={styles.label}>Categorie</Text>
      <Text>{listing.category}</Text>
      <Text style={styles.label}>Beschrijving</Text>
      <Text>{listing.description}</Text>
      <Text style={styles.label}>Verkoper</Text>
      <Text>{listing.seller_name}</Text>
      <Text>{listing.seller_contact}</Text>

      {!isOwner && !listing.sold && (
        <Button
          title="Ophaalafspraak plannen"
          onPress={() =>
            router.push({
              pathname: "/appointment",
              params: { listingId: listing.id },
            })
          }
        />
      )}
      {isOwner && !listing.sold && (
        <Button title="Markeer als verkocht" onPress={onMarkAsSold} />
      )}
      {isOwner && (
        <Button title="Verwijderen" color="red" onPress={confirmDelete} />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 8,
  },
  photo: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  price: {
    fontSize: 20,
  },
  sold: {
    color: "red",
    fontWeight: "bold",
  },
  label: {
    color: "gray",
    marginTop: 12,
  },
});

export default ListingDetail;
