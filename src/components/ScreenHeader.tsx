import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenHeaderProps {
  title: string;
  buttonLabel?: string;
  onButtonPress?: () => void;
}

const ScreenHeader = ({
  title,
  buttonLabel,
  onButtonPress,
}: ScreenHeaderProps) => {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        {buttonLabel && (
          <Pressable onPress={onButtonPress}>
            <Text style={styles.button}>{buttonLabel}</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  button: {
    fontSize: 16,
    color: "#2563eb",
  },
});

export default ScreenHeader;
