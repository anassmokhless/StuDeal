import { StyleSheet, Text, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";

const Favorites = () => {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Favorieten" />
      <View style={styles.content}>
        <Text>Hier komen je favorieten.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
});

export default Favorites;
