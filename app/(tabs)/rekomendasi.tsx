import { useUser } from "@clerk/clerk-react";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import ImageContainer from "@/components/imageContainer";
import { Colors } from "@/constant/Colors";

export default function Rekomendasi() {
  const { user } = useUser();
  const [consumed, setConsumed] = useState<any>({});
  const [requirements, setRequirements] = useState<any>({});
  const [loading, setLoading] = useState(true);

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const getConsumeHistory = async () => {
    const today = new Date();
    const todayString = formatDate(today);
    const response = await fetch(
      `https://nutridetect-api.vercel.app/consumption/${user?.username}/${todayString}/total`,
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setConsumed(data);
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

  useEffect(() => {
    getRequirements();
    getConsumeHistory();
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
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>NutriAdvisor</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.tableContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.headerText}>Gizi</Text>
            <Text style={styles.headerText}>Konsumsi</Text>
            <Text style={styles.headerText}>AKG</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.cell}>Kalori</Text>
            <Text style={styles.cell}>{consumed.energy} kkal</Text>
            <Text style={styles.cell}>{requirements.energy} kkal</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.cell}>Karbohidrat</Text>
            <Text style={styles.cell}>{consumed.carbs} g</Text>
            <Text style={styles.cell}>{requirements.carbs} g</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.cell}>Natrium</Text>
            <Text style={styles.cell}>{consumed.sodium} mg</Text>
            <Text style={styles.cell}>{requirements.sodium} mg</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.cell}>Serat</Text>
            <Text style={styles.cell}>{consumed.fiber} g</Text>
            <Text style={styles.cell}>{requirements.fiber} g</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.cell}>Lemak</Text>
            <Text style={styles.cell}>{consumed.fat} g</Text>
            <Text style={styles.cell}>{requirements.fat} g</Text>
          </View>
        </View>
        <Text style={styles.desc}>
          Anda kekurangan karbohidrat untuk memenuhi AKG harian. Kami
          menyarankan anda untuk mengonsumsi makanan berikut:
        </Text>
        <ImageContainer
          image={require("@/assets/images/nasi.png")}
          name="Nasi Putih"
          karbo="129"
          natrium="1"
          serat="0.4"
          lemak="0.3"
        />
        <ImageContainer
          image={require("@/assets/images/kentang_goreng.jpg")}
          name="Kentang Goreng"
          karbo="35"
          natrium="270"
          serat="3"
          lemak="15"
        />

        <Text style={styles.desc}>
          Berdasarkan makanan yang sering anda konsumsi pada minggu ini, kami
          menyarankan anda untuk mencoba makanan berikut:
        </Text>
        <ImageContainer
          image={require("@/assets/images/nasi_ikan.jpg")}
          name="Nasi Ikan Nila"
          karbo="53"
          natrium="650"
          serat="4"
          lemak="22"
        />
        <ImageContainer
          image={require("@/assets/images/mi_ayam_bakso.jpg")}
          name="Mi Ayam Bakso"
          karbo="58"
          natrium="1200"
          serat="4"
          lemak="21"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.Blue50,
    flex: 1,
    paddingBottom: 0,
  },
  tableContainer: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.Blue700,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: Colors.Blue600,
  },
  desc: {
    fontSize: 16,
    marginVertical: 10,
    textAlign: "justify",
    color: Colors.Blue950,
  },
  headerRow: {
    flexDirection: "row",
    backgroundColor: Colors.Blue300,
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomWidth: 2,
    borderBottomColor: Colors.Blue700,
  },
  row: {
    flexDirection: "row",
    paddingVertical: 10,
  },
  headerText: {
    flex: 1,
    textAlign: "center",
    fontWeight: "bold",
    color: Colors.Blue950,
  },
  cell: {
    flex: 1,
    textAlign: "center",
    color: "#002366",
  },
});
