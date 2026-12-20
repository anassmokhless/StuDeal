import { Link, router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";

const Index = () => {
  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Aanbod"
        buttonLabel="+ Nieuw"
        onButtonPress={() => router.push("/listings/new")}
      />
      <View style={styles.content}>
        <Link href={{ pathname: "/listings/[id]", params: { id: "1" } }}>
          <Text>Tijdelijke link naar zoekertje 1</Text>
        </Link>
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

export default Index;
