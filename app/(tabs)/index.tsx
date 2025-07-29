import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useUser } from "@clerk/clerk-react";
import { useRouter } from "expo-router";

import TextContainer from "@/components/textContainer";
import CircularProgress from "@/components/CircularProgress";
import Button from "@/components/button";
import Bar from "@/components/BarChart";
import { getBarData } from "@/types/barData";

import { Colors } from "@/constant/Colors";

export default function Dashboard() {
  const { user } = useUser();
  const router = useRouter();
  const [summary, setSummary] = useState<any>({});
  const [percentage, setPercentage] = useState(0);
  const [barData, setBarData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const getSummary = async () => {
    const today = new Date();
    const todayString = formatDate(today);
    const response = await fetch(
      `https://nutridetect-api.vercel.app/consumption/${user?.username}/${todayString}/total`,
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setSummary(data);
  };

  const getPercentage = async () => {
    const today = new Date();
    const todayString = formatDate(today);
    const response = await fetch(
      `https://nutridetect-api.vercel.app/nutrition/${user?.username}/${todayString}`,
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setPercentage(data.percentages.energy);
  };

  const getBarChartData = async () => {
    const data = await getBarData(user?.username || "");
    setBarData(data);
  };

  useEffect(() => {
    getSummary();
    getPercentage();
    getBarChartData();
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: Colors.Blue50,
        }}
      >
        <ActivityIndicator size="large" color={Colors.Blue500} />
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.Blue50 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, backgroundColor: Colors.Blue50 }}
      >
        <View style={styles.progressContainer}>
          <Text style={styles.header}>Hello, {user?.username}</Text>

          <CircularProgress percentage={percentage} />
          <Text style={styles.totalCalories}>Total Kalori</Text>
          <Text style={styles.calorieValue}>{summary.energy} kkal</Text>
        </View>
        <View style={styles.container}>
          <TextContainer
            karbo={summary.carbs}
            karboPercentage={"15%"}
            natrium={summary.sodium}
            natriumPercentage={"12%"}
            serat={summary.fiber}
            seratPercentage={"5%"}
            lemak={summary.fat}
            lemakPercentage={"8%"}
          />

          <View style={styles.chartContainer}>
            <Bar data={barData} />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="Riwayat"
              onPress={() => {
                router.push("/riwayat");
              }}
            />
            <Button
              title="Rekomendasi"
              onPress={() => {
                router.push("/rekomendasi");
              }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Blue50,
    padding: 20,
    paddingBottom: 0,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginBottom: 20,
    padding: 20,
    color: Colors.Blue700,
  },
  progressContainer: {
    alignItems: "center",
    backgroundColor: Colors.Blue300,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  totalCalories: {
    fontSize: 20,
    marginTop: 10,
    color: Colors.Blue700,
  },
  calorieValue: {
    fontSize: 36,
    fontWeight: "bold",
    color: Colors.Blue700,
    marginBottom: 24,
  },
  chartContainer: {
    backgroundColor: Colors.Blue50,
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
