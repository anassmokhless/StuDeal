import DateTimePicker from "@react-native-community/datetimepicker";
import { router, useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { ListingsContext } from "../context/ListingsContext";
import { createAppointment } from "../lib/appointments";
import { loadProfile, saveProfile } from "../utils/profile";

const AppointmentScreen = () => {
  const { listingId } = useLocalSearchParams<{ listingId: string }>();
  const { session } = useContext(AuthContext);
  const { listings } = useContext(ListingsContext);
  const [name, setName] = useState<string>("");
  const [contact, setContact] = useState<string>("");
  const [pickupAt, setPickupAt] = useState<Date>(() => new Date());
  const [pickerMode, setPickerMode] = useState<"date" | "time" | null>(null);
  const [error, setError] = useState<string>("");
  const [busy, setBusy] = useState<boolean>(false);

  const userId = session?.user.id;
  const listing = listings.find((item) => item.id === Number(listingId));

  useEffect(() => {
    const loadSavedProfile = async () => {
      if (userId === undefined) return;
      const profile = await loadProfile(userId);
      if (profile !== null) {
        setName(profile.name);
        setContact(profile.contact);
      }
    };
    loadSavedProfile();
  }, [userId]);

  const onConfirm = async () => {
    if (userId === undefined || listing === undefined) return;

    if (name.trim() === "" || contact.trim() === "") {
      setError("Naam en contact zijn verplicht.");
      return;
    }
    if (pickupAt.getTime() <= Date.now()) {
      setError("Kies een moment in de toekomst.");
      return;
    }

    setError("");
    setBusy(true);
    try {
      await saveProfile(userId, { name: name.trim(), contact: contact.trim() });
      await createAppointment({
        listing_id: listing.id,
        buyer_name: name.trim(),
        buyer_contact: contact.trim(),
        pickup_at: pickupAt.toISOString(),
      });
      router.dismissAll();
      router.navigate("/appointments");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Er ging iets mis.");
    } finally {
      setBusy(false);
    }
  };

  if (listing === undefined) {
    return <Text style={styles.container}>Zoekertje niet gevonden.</Text>;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>{listing.title}</Text>
      <Text>
        Verkoper: {listing.seller_name} ({listing.seller_contact})
      </Text>

      <Text style={styles.label}>Ophaalmoment</Text>
      <Text style={styles.moment}>
        {pickupAt.toLocaleString("nl-BE", {
          dateStyle: "full",
          timeStyle: "short",
        })}
      </Text>
      <Button title="Datum kiezen" onPress={() => setPickerMode("date")} />
      <Button title="Uur kiezen" onPress={() => setPickerMode("time")} />
      {pickerMode !== null && (
        <DateTimePicker
          value={pickupAt}
          mode={pickerMode}
          is24Hour={true}
          onValueChange={(_event, selectedDate) => {
            setPickerMode(null);
            setPickupAt(selectedDate);
          }}
          onDismiss={() => setPickerMode(null)}
        />
      )}

      <Text style={styles.label}>Je naam</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Contact (gsm of e-mail)</Text>
      <TextInput
        style={styles.input}
        value={contact}
        onChangeText={setContact}
      />

      {error !== "" && <Text style={styles.error}>{error}</Text>}
      <Button
        title={busy ? "Bezig..." : "Afspraak bevestigen"}
        onPress={onConfirm}
        disabled={busy}
      />
      <Button title="Sluiten" color="gray" onPress={() => router.back()} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  label: {
    color: "gray",
    marginTop: 8,
  },
  moment: {
    fontSize: 16,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
  },
  error: {
    color: "red",
  },
});

export default AppointmentScreen;
