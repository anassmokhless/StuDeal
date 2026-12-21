import DateTimePicker from "@react-native-community/datetimepicker";
import { router, useLocalSearchParams } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useContext, useEffect, useState } from "react";
import {
  Button,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { ListingsContext } from "../context/ListingsContext";
import { createAppointment } from "../lib/appointments";
import { colors } from "../theme";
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

  const headerHeight = useHeaderHeight();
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
    <KeyboardAvoidingView
      style={styles.flex}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{listing.title}</Text>
        <Text style={styles.seller}>Verkoper: {listing.seller_name}</Text>
        <Text style={styles.seller} selectable>
          {listing.seller_contact}
        </Text>

        <Text style={styles.label}>Ophaalmoment</Text>
        <Text style={styles.moment}>
          {pickupAt.toLocaleString("nl-BE", {
            dateStyle: "full",
            timeStyle: "short",
          })}
        </Text>
        <Button
          title="Datum kiezen"
          color={colors.primary}
          onPress={() => setPickerMode("date")}
        />
        <Button
          title="Uur kiezen"
          color={colors.primary}
          onPress={() => setPickerMode("time")}
        />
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
          color={colors.primary}
          onPress={onConfirm}
          disabled={busy}
        />
        <Button
          title="Sluiten"
          color={colors.secondaryText}
          onPress={() => router.back()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    padding: 20,
    gap: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  seller: {
    fontSize: 15,
    color: colors.secondaryText,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginTop: 10,
  },
  moment: {
    backgroundColor: colors.primarySoft,
    color: colors.primary,
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
    padding: 14,
    borderRadius: 10,
    overflow: "hidden",
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    marginVertical: 6,
  },
});

export default AppointmentScreen;
