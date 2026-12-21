import { Button, Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../theme";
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
      <Text style={styles.moment}>
        {new Date(appointment.pickup_at).toLocaleString("nl-BE", {
          dateStyle: "full",
          timeStyle: "short",
        })}
      </Text>
      <Text style={styles.contact}>
        {isBuyer
          ? `Verkoper: ${appointment.listing.seller_name}`
          : `Koper: ${appointment.buyer_name}`}
      </Text>
      <Text style={styles.contact} selectable>
        {isBuyer
          ? appointment.listing.seller_contact
          : appointment.buyer_contact}
      </Text>
      <Button
        title={isBuyer ? "Annuleren" : "Weigeren"}
        color={colors.danger}
        onPress={onCancel}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    gap: 6,
  },
  label: {
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    color: colors.primary,
    fontSize: 13,
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    overflow: "hidden",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  moment: {
    fontSize: 15,
    color: colors.text,
  },
  contact: {
    fontSize: 15,
    color: colors.secondaryText,
  },
});

export default AppointmentItem;
