import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme";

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
    backgroundColor: colors.background,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text,
  },
  button: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
});

export default ScreenHeader;
