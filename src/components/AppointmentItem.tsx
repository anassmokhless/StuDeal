import { Button, Pressable, StyleSheet, Text } from "react-native";
import { Appointment } from "../types";

interface AppointmentItemProps {
  appointment: Appointment;
  isBuyer: boolean;
  onPress: () => void;
  onCancel: () => void;
}

const AppointmentItem = ({
  appointment,
  isBuyer,
  onPress,
  onCancel,
}: AppointmentItemProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.label}>
        {isBuyer ? "Ik haal op" : "Komt ophalen"}
      </Text>
      <Text style={styles.title}>{appointment.listing.title}</Text>
      <Text>
        {new Date(appointment.pickup_at).toLocaleString("nl-BE", {
          dateStyle: "full",
          timeStyle: "short",
        })}
      </Text>
      <Text style={styles.contact}>
        {isBuyer
          ? `Verkoper: ${appointment.listing.seller_name} (${appointment.listing.seller_contact})`
          : `Koper: ${appointment.buyer_name} (${appointment.buyer_contact})`}
      </Text>
      <Button
        title={isBuyer ? "Annuleren" : "Weigeren"}
        color="red"
        onPress={onCancel}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    gap: 4,
  },
  label: {
    color: "gray",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  contact: {
    marginBottom: 8,
  },
});

export default AppointmentItem;
