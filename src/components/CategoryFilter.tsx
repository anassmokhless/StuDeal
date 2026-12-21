import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme";
import { CATEGORIES } from "../types";

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps) => {
  return (
    <View style={styles.row}>
      {["Alle", ...CATEGORIES].map((category) => (
        <Pressable
          key={category}
          style={[styles.chip, category === selected && styles.selected]}
          onPress={() => onSelect(category)}
        >
          <Text
            style={[styles.text, category === selected && styles.selectedText]}
          >
            {category}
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
