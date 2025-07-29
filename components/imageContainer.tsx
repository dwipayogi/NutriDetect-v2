import { View, Text, Image, StyleSheet } from "react-native";

import { Colors } from "@/constant/Colors";

export default function ImageContainer({
  image,
  name,
  karbo,
  natrium,
  serat,
  lemak,
}: any) {
  return (
    <View style={styles.foodItem}>
      <Image source={image} style={styles.foodImage} />
      <View style={{ flex: 1 }}>
        <Text style={styles.foodName}>{name}</Text>
        <View style={styles.foodText}>
          <Text style={styles.foodInfo}>Karbohidrat</Text>
          <Text style={styles.foodInfo}>{karbo} g</Text>
        </View>
        <View style={styles.foodText}>
          <Text style={styles.foodInfo}>Natrium</Text>
          <Text style={styles.foodInfo}>{natrium} mg</Text>
        </View>
        <View style={styles.foodText}>
          <Text style={styles.foodInfo}>Serat</Text>
          <Text style={styles.foodInfo}>{serat} g</Text>
        </View>
        <View style={styles.foodText}>
          <Text style={styles.foodInfo}>Lemak</Text>
          <Text style={styles.foodInfo}>{lemak} g</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  foodItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.White,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  foodImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 10,
  },
  foodName: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.Blue950,
  },
  foodText: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  foodInfo: {
    fontSize: 14,
    color: Colors.Blue950,
  },
});
