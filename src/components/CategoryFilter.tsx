import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme";

interface CategoryFilterProps {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
}

const CategoryFilter = ({
  options,
  selected,
  onSelect,
}: CategoryFilterProps) => {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Pressable
          key={option}
          style={[styles.chip, option === selected && styles.selected]}
          onPress={() => onSelect(option)}
        >
          <Text
            style={[styles.text, option === selected && styles.selectedText]}
          >
            {option}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  chip: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 20,
    justifyContent: "center",
    backgroundColor: colors.neutral,
  },
  selected: {
    backgroundColor: colors.primary,
  },
  text: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.neutralText,
  },
  selectedText: {
    color: colors.surface,
  },
});

export default CategoryFilter;
