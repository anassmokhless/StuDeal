import { router, useLocalSearchParams } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

const AppointmentModal = () => {
  const { listingId } = useLocalSearchParams<{ listingId: string }>();

  return (
    <View style={styles.container}>
      <Text>Afspraak plannen voor zoekertje {listingId}</Text>
      <Button title="Sluiten" onPress={() => router.back()} />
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

export default AppointmentModal;
