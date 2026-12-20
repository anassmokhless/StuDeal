import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";
import { AuthContext } from "../../context/AuthContext";

const Appointments = () => {
  const { signOut } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Mijn afspraken"
        buttonLabel="Uitloggen"
        onButtonPress={signOut}
      />
      <View style={styles.content}>
        <Text>Hier komen je afspraken.</Text>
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

export default Appointments;
