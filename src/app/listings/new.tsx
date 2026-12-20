import { StyleSheet, Text, View } from "react-native";

const NewListing = () => {
  return (
    <View style={styles.container}>
      <Text>Hier komt het formulier.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});

export default NewListing;
