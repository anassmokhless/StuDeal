import { useContext } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function Index() {
  const { signOut } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text>StuDeal</Text>
      <Button title="Uitloggen" onPress={signOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
