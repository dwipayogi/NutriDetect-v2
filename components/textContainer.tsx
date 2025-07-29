import { View, Text, StyleSheet } from "react-native";

import { Colors } from "@/constant/Colors";

export default function TextContainer({
  karbo,
  karboPercentage,
  natrium,
  natriumPercentage,
  serat,
  seratPercentage,
  lemak,
  lemakPercentage,
  style,
}: {
  karbo: string;
  karboPercentage: string;
  natrium: string;
  natriumPercentage: string;
  serat: string;
  seratPercentage: string;
  lemak: string;
  lemakPercentage: string;
  style?: any;
}) {
  return (
    <View style={[styles.nutritionInfo, style]}>
      <View style={styles.nutritionItem}>
        <Text style={styles.nutritionLabel}>Karbohidrat</Text>
        <Text style={styles.nutritionValue}>{karbo} g</Text>
        <Text style={styles.nutritionPercentage}>{karboPercentage} AKG</Text>
      </View>
      <View style={styles.nutritionItem}>
        <Text style={styles.nutritionLabel}>Natrium</Text>
        <Text style={styles.nutritionValue}>{natrium} mg</Text>
        <Text style={styles.nutritionPercentage}>{natriumPercentage} AKG</Text>
      </View>
      <View style={styles.nutritionItem}>
        <Text style={styles.nutritionLabel}>Serat</Text>
        <Text style={styles.nutritionValue}>{serat} g</Text>
        <Text style={styles.nutritionPercentage}>{seratPercentage} AKG</Text>
      </View>
      <View style={styles.nutritionItem}>
        <Text style={styles.nutritionLabel}>Lemak</Text>
        <Text style={styles.nutritionValue}>{lemak} g</Text>
        <Text style={styles.nutritionPercentage}>{lemakPercentage} AKG</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  nutritionInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors.White,
    marginBottom: 20,
    padding: 20,
    boxShadow: "8px 8px 8px rgba(0, 0, 0, 0.08)",
    borderRadius: 10,
  },
  nutritionItem: {
    alignItems: "center",
  },
  nutritionValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.Blue950,
  },
  nutritionLabel: {
    fontSize: 14,
    color: Colors.Blue950,
  },
  nutritionPercentage: {
    fontSize: 12,
    color: Colors.Blue950,
  },
});
