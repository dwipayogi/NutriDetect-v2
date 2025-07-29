import { View, ScrollView, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "@clerk/clerk-react";
import * as ImageManipulator from 'expo-image-manipulator';
import { useRouter, useLocalSearchParams } from "expo-router";
import ImageContainer from "@/components/imageContainer";
import TextContainer from "@/components/textContainer";
import Button from "@/components/button";

import { Colors } from "@/constant/Colors";
import { useEffect, useState } from "react";

// Define types for our data structure
interface NutritionalInfo {
  name: string;
  energy: string;
  fat: string;
  carbs: string;
  fiber: string;
  sodium: string;
}

interface FoodItem {
  class: string;
  bounding_box: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  nutritional_info: NutritionalInfo;
}

interface AnalysisResult {
  result: FoodItem[];
}

export default function Scanning() {
  const { user } = useUser();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  const [requirements, setRequirements] = useState<any>({});
  const [totalNutrition, setTotalNutrition] = useState({
    calories: 0,
    carbs: 0,
    sodium: 0,
    fiber: 0,
    fat: 0,
  });
  const getRequirements = async () => {
    const response = await fetch(
      `https://nutridetect-api.vercel.app/requirement/${user?.username}`,
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setRequirements(data);
  };

  useEffect(() => {
    if (params.results) {
      try {
        const parsedResults = JSON.parse(params.results as string);
        setAnalysisData(parsedResults);

        const totals = {
          name: "makan",
          calories: 0,
          carbs: 0,
          sodium: 0,
          fiber: 0,
          fat: 0,
        };

        parsedResults.result.forEach((item: FoodItem) => {
          totals.calories += parseInt(
            item.nutritional_info["energy"].split(" ")[0]
          );
          totals.carbs += parseFloat(
            item.nutritional_info["carbs"].split(" ")[0]
          );
          totals.sodium += parseFloat(
            item.nutritional_info["sodium"].split(" ")[0]
          );
          totals.fiber += parseFloat(
            item.nutritional_info["fiber"].split(" ")[0]
          );
          totals.fat += parseFloat(item.nutritional_info["fat"].split(" ")[0]);
        });

        setTotalNutrition(totals);
        getRequirements();
      } catch (error) {
        console.error("Error parsing results:", error);
      }
    }
  }, [params.results]);

  const caloriePercentage = Math.round(
    (totalNutrition.calories / requirements.energy) * 100
  );
  const carbsPercentage = Math.round(
    (totalNutrition.carbs / requirements.carbs) * 100
  );
  const sodiumPercentage = Math.round(
    (totalNutrition.sodium / requirements.sodium) * 100
  );
  const fiberPercentage = Math.round(
    (totalNutrition.fiber / requirements.fiber) * 100
  );
  const fatPercentage = Math.round(
    (totalNutrition.fat / requirements.fat) * 100
  );

  function Kembali() {
    router.back();
  }

  async function Simpan() {
  try {
    const response = await fetch(
      `https://nutridetect-api.vercel.app/consumption/${user?.username}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "makan",
          image: "default-food-image.jpg",
          carbs: totalNutrition.carbs.toString(),
          sodium: totalNutrition.sodium.toString(),
          fiber: totalNutrition.fiber.toString(),
          fat: totalNutrition.fat.toString(),
          energy: totalNutrition.calories.toString(),
        }),
      }
    );

    if (response.ok) {
      console.log("Data saved successfully");
      router.push("/");
    } else {
      const errorData = await response.json().catch(() => null);
      console.error("Error saving data:", response.status, errorData);
      alert("Gagal menyimpan data. Silakan coba lagi.");
    }
  } catch (error) {
    console.error("Network error:", error);
    alert("Terjadi kesalahan jaringan. Silakan coba lagi.");
  }
}

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.Blue50 }}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🍚</Text>
          </View>
          <Text style={styles.title}>Hasil Analisis</Text>
          <View style={styles.resultCard}>
            <Text style={styles.titleCard}>Total Kalori</Text>
            <Text style={styles.totalCalories}>
              {totalNutrition.calories} kkal
            </Text>
            <Text style={styles.percentage}>{caloriePercentage}% AKG</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Kandungan Nutrisi</Text>
        <TextContainer
          karbo={totalNutrition.carbs.toFixed(1)}
          natrium={totalNutrition.sodium.toFixed(1)}
          serat={totalNutrition.fiber.toFixed(1)}
          lemak={totalNutrition.fat.toFixed(1)}
          karboPercentage={`${carbsPercentage}%`}
          natriumPercentage={`${sodiumPercentage}%`}
          seratPercentage={`${fiberPercentage}%`}
          lemakPercentage={`${fatPercentage}%`}
        />

        <View>
          <Text style={styles.sectionTitle}>Detail Makanan</Text>
          {analysisData?.result.map((item, index) => (
            <ImageContainer
              key={index}
              image={getFoodImage(item.class)}
              name={item.nutritional_info["name"]}
              karbo={item.nutritional_info["carbs"].split(" ")[0]}
              natrium={item.nutritional_info["sodium"].split(" ")[0]}
              serat={item.nutritional_info["fiber"].split(" ")[0]}
              lemak={item.nutritional_info["fat"].split(" ")[0]}
            />
          ))}
        </View>

        <View style={styles.footer}>
          <Button title="Kembali" onPress={Kembali} />
          <Button title="Simpan" onPress={Simpan} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Helper function to get the appropriate food image based on food class
function getFoodImage(foodClass: string) {
  const imageMap: { [key: string]: any } = {
    Nasi: require("@/assets/images/nasi.png"),
    Tahu: require("@/assets/images/tahu.png"),
    Tempe: require("@/assets/images/tempe.png"),
    "Telur Dadar": require("@/assets/images/telur.png"),
    "Ayam Goreng": require("@/assets/images/ayam.png"),
    "Sayur kangkung": {
      uri: "https://cdn-icons-png.flaticon.com/512/5346/5346330.png",
    },
    // Add more food types as needed
  };

  return imageMap[foodClass] || require("@/assets/images/nasi.png"); // Default image if not found
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Blue50,
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.Blue500,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.Blue500,
    marginBottom: 10,
  },
  resultCard: {
    backgroundColor: Colors.Blue100,
    borderColor: Colors.Blue500,
    borderWidth: 2,
    padding: 20,
    paddingHorizontal: 64,
    borderRadius: 10,
    alignItems: "center",
    boxShadow: "8px 8px 8px rgba(0, 0, 0, 0.08)",
  },
  titleCard: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.Blue950,
  },
  totalCalories: {
    fontSize: 36,
    fontWeight: "bold",
    color: Colors.Blue800,
  },
  percentage: {
    fontSize: 16,
    color: Colors.Blue800,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: Colors.Blue950,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 28,
  },
});
