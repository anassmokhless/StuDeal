import { router, useLocalSearchParams } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

const ListingDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text>Detail van zoekertje {id}</Text>
      <Button
        title="Ophaalafspraak plannen"
        onPress={() =>
          router.push({ pathname: "/appointment", params: { listingId: id } })
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
});

export default ListingDetail;
