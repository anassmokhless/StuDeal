import { Pressable, StyleSheet, Text, View } from "react-native";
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
          style={[styles.button, category === selected && styles.selected]}
          onPress={() => onSelect(category)}
        >
          <Text style={category === selected && styles.selectedText}>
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
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  button: {
    backgroundColor: "white",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  selected: {
    backgroundColor: "black",
  },
  selectedText: {
    color: "white",
  },
});

export default CategoryFilter;
