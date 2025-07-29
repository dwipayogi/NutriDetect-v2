import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useUser } from "@clerk/clerk-react";

import ImageContainer from "@/components/imageContainer";

import { Colors } from "@/constant/Colors";
import { SummaryType } from "@/types/summary";

// Image mapping object based on available images
const imageMapping: { [key: string]: any } = {
  nasi_goreng: require("@/assets/images/nasi_goreng.jpg"),
  jus_jeruk: require("@/assets/images/jus_jeruk.jpg"),
  sate_ayam: require("@/assets/images/sate_ayam.jpg"),
  sayur_kacang: require("@/assets/images/sayur_kacang.jpg"),
  roti_gandum: require("@/assets/images/roti_gandum.jpg"),
  salad_buah: require("@/assets/images/salad_buah.jpg"),
  mie_instan: require("@/assets/images/mie_instan.jpg"),
  keripik_kentang: require("@/assets/images/keripik_kentang.jpg"),
  sosis_bakar: require("@/assets/images/sosis_bakar.jpg"),
  // Add other images from your assets
  ayam: require("@/assets/images/ayam.png"),
  nasi: require("@/assets/images/nasi.png"),
  tahu: require("@/assets/images/tahu.png"),
  telur: require("@/assets/images/telur.png"),
  tempe: require("@/assets/images/tempe.png"),
  // Default fallback image
  default: require("@/assets/images/icon.png"),
};

export default function NutriTrack() {
  const { user } = useUser();
  const [selectedDate, setSelectedDate] = useState(6); // Start with today (index 6)
  const [summary, setSummary] = useState<any>({
    carbs: 0,
    sodium: 0,
    fiber: 0,
    fat: 0,
    totalCalories: 0,
  });
  const [consumed, setConsumed] = useState<any>([]);
  const [requirements, setRequirements] = useState<any>({
    carbs: 1000,
    sodium: 200,
    fiber: 200,
    fat: 200,
    totalCalories: 2000,
  });
  const [loading, setLoading] = useState(true);

  // Generate dates for the past week
  const generateWeekDates = () => {
    const dates = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      dates.push(date);
    }

    return dates;
  };

  const weekDates = generateWeekDates();
  const dayNames = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
  ];

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const getSummary = async () => {
    const selectedDateString = formatDate(weekDates[selectedDate]);
    const response = await fetch(
      `https://nutridetect-api.vercel.app/consumption/${user?.username}/${selectedDateString}/total`,
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setSummary(data);
  };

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

  const getConsumeHistory = async () => {
    const selectedDateString = formatDate(weekDates[selectedDate]);
    const response = await fetch(
      `https://nutridetect-api.vercel.app/consumption/${user?.username}/${selectedDateString}`,
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setConsumed(data);
  };

  useEffect(() => {
    getSummary();
    getRequirements();
    getConsumeHistory();
    setLoading(false);
  }, [selectedDate]);

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: Colors.Blue50,
        }}
      >
        <ActivityIndicator size="large" color={Colors.Blue500} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>NutriTrack</Text>

      {/* Date Selector */}
      <View style={styles.dateContainer}>
        {weekDates.map((date, index) => (
          <View
            key={index}
            style={[
              styles.dateItem,
              index === selectedDate && styles.selectedDate, // Highlight selected date
            ]}
            onTouchStart={() => setSelectedDate(index)} // Update selected date on touch
          >
            <Text
              style={[
                styles.dateText,
                index === selectedDate && styles.selectedText,
              ]}
            >
              {date.getDate()}
            </Text>
            <Text
              style={[
                styles.dateText,
                index === selectedDate && styles.selectedText,
              ]}
            >
              {index === 6 ? "Hari ini" : dayNames[date.getDay()]}
            </Text>
          </View>
        ))}
      </View>

      {/* Nutrition Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>Ringkasan Asupan Nutrisi</Text>
        {Object.keys(summary).map((key, index) => {
          const value = summary[key as keyof SummaryType];
          const max = requirements[key as keyof SummaryType];
          const percentage = Math.min((value / max) * 100, 100); // Calculate percentage
          return (
            <View key={index} style={styles.progressBarContainer}>
              <View style={styles.progressLabel}>
                <Text>
                    {key === "carbs"
                    ? "Karbohidrat"
                    : key === "sodium"
                    ? "Natrium"
                    : key === "fiber"
                    ? "Serat" 
                    : key === "fat"
                    ? "Lemak"
                    : key === "totalCalories" || key === "energy"
                    ? "Kalori"
                    : key.charAt(0).toUpperCase() + key.slice(1)}
                </Text>
                <Text>
                  {value}{" "}
                    { key === "energy"
                    ? "kkal"
                    : key === "sodium"
                    ? "mg"
                    : "g"}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View
                  style={[styles.progress, { width: `${percentage}%` }]} // Adjust width dynamically
                />
              </View>
            </View>
          );
        })}
      </View>

      {/* Meal List */}
      <ScrollView style={styles.mealList} showsVerticalScrollIndicator={false}>
        {consumed.length === 0 && (
          <Text style={{ textAlign: "center", color: Colors.Blue600 }}>
            Belum ada ada
          </Text>
        )}
        {consumed.map((meal: any, index: number) => (
          <ImageContainer
            key={index}
            image={imageMapping[meal.image] || imageMapping["default"]}
            name={meal.name}
            karbo={meal.carbs}
            natrium={meal.sodium}
            serat={meal.fiber}
            lemak={meal.fat}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Blue50,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: Colors.Blue600,
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  dateItem: {
    alignItems: "center",
    padding: 5,
  },
  selectedDate: {
    backgroundColor: Colors.Blue600,
    borderRadius: 10,
    padding: 5,
  },
  dateText: {
    fontSize: 12,
    color: Colors.Blue600,
  },
  selectedText: {
    color: Colors.White,
  },
  summaryContainer: {
    backgroundColor: Colors.White,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.Blue400,
    padding: 12,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.Blue950,
    textAlign: "center",
    marginBottom: 10,
  },
  progressBarContainer: {
    marginBottom: 10,
  },
  progressLabel: {
    fontSize: 14,
    marginBottom: 5,
    color: Colors.Blue950,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressBar: {
    height: 12,
    backgroundColor: Colors.Blue200,
    borderRadius: 6,
    overflow: "hidden",
  },
  progress: {
    height: "100%",
    backgroundColor: Colors.Blue500,
    borderRadius: 6,
  },
  mealList: {
    flex: 1,
  },
});
