import { router, useFocusEffect } from "expo-router";
import { useCallback, useContext, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import AppointmentItem from "../../components/AppointmentItem";
import ScreenHeader from "../../components/ScreenHeader";
import { AuthContext } from "../../context/AuthContext";
import { cancelAppointment, getAppointments } from "../../lib/appointments";
import { Appointment } from "../../types";
import { scheduleReminders } from "../../utils/notifications";

const Appointments = () => {
  const { session, signOut } = useContext(AuthContext);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const loadAppointments = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAppointments();
      setAppointments(data);
      await scheduleReminders(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Er ging iets mis.");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadAppointments();
    }, []),
  );

  const onCancel = async (id: number) => {
    try {
      await cancelAppointment(id);
      await loadAppointments();
    } catch (e) {
      Alert.alert("Fout", e instanceof Error ? e.message : "Er ging iets mis.");
    }
  };

  const confirmCancel = (id: number) => {
    Alert.alert("Afspraak verwijderen", "Ben je zeker?", [
      { text: "Nee", style: "cancel" },
      { text: "Ja", style: "destructive", onPress: () => onCancel(id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Mijn afspraken"
        buttonLabel="Uitloggen"
        onButtonPress={signOut}
      />
      {error !== "" && <Text style={styles.error}>{error}</Text>}
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <AppointmentItem
            appointment={item}
            isBuyer={item.buyer_id === session?.user.id}
            onPress={() =>
              router.push({
                pathname: "/listings/[id]",
                params: { id: item.listing_id },
              })
            }
            onCancel={() => confirmCancel(item.id)}
          />
        )}
        refreshing={loading}
        onRefresh={loadAppointments}
        ListEmptyComponent={
          <Text style={styles.message}>
            {loading ? "Laden..." : "Je hebt nog geen afspraken."}
          </Text>
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  list: {
    paddingTop: 16,
  },
  message: {
    textAlign: "center",
    marginTop: 32,
    color: "gray",
  },
  error: {
    color: "red",
    textAlign: "center",
    padding: 16,
  },
});

export default Appointments;
