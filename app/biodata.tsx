import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-react";
import Input from "@/components/input";
import Button from "@/components/button";

import { Colors } from "@/constant/Colors";

export default function Biodata() {
  const { user } = useUser();
  const router = useRouter();

  const [tanggal, setTanggal] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("");
  const [tinggiBadan, setTinggiBadan] = useState("");
  const [beratBadan, setBeratBadan] = useState("");
  const [aktivitasFisik, setAktivitasFisik] = useState("");

  async function updateBiodata() {
    if (
      !tanggal ||
      !jenisKelamin ||
      !tinggiBadan ||
      !beratBadan ||
      !aktivitasFisik
    ) {
      return;
    }

    await fetch(`https://nutridetect-api.vercel.app/users/${user?.username}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tanggal: tanggal,
        jenisKelamin: jenisKelamin,
        tinggiBadan: tinggiBadan,
        beratBadan: beratBadan,
        aktivitasFisik: aktivitasFisik,
      }),
    });
    router.push("/");
  }

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Isi Biodata</Text>
          <Text style={styles.desc}>
            Isi Biodata untuk menyesuaikan Angka Kebutuhan Gizi (AKG) harian
            anda
          </Text>
        </View>

        <View style={{ width: "100%" }}>
          <Text style={styles.label}>Tanggal Lahir</Text>
          <Input
            placeholder="(yyyy-mm-dd)"
            value={tanggal}
            onChangeText={(tanggal) => {
              setTanggal(tanggal);
            }}
          />
        </View>

        <View style={{ width: "100%" }}>
          <Text style={styles.label}>Jenis Kelamin</Text>
          <Input
            placeholder="Masukkan jenis kelamin"
            value={jenisKelamin}
            onChangeText={(jenisKelamin) => {
              setJenisKelamin(jenisKelamin);
            }}
          />
        </View>

        <View style={{ width: "100%" }}>
          <Text style={styles.label}>Tinggi Badan</Text>
          <Input
            placeholder="Masukkan tinggi badan"
            value={tinggiBadan}
            onChangeText={(tinggiBadan) => {
              setTinggiBadan(tinggiBadan);
            }}
          />
        </View>

        <View style={{ width: "100%" }}>
          <Text style={styles.label}>Berat Badan</Text>
          <Input
            placeholder="Masukkan berat badan"
            value={beratBadan}
            onChangeText={(beratBadan) => {
              setBeratBadan(beratBadan);
            }}
          />
        </View>

        <View style={{ width: "100%" }}>
          <Text style={styles.label}>Aktivitas Fisik</Text>
          <Input
            placeholder="Masukkan aktivitas fisik"
            value={aktivitasFisik}
            onChangeText={(aktivitasFisik) => {
              setAktivitasFisik(aktivitasFisik);
            }}
          />
        </View>

        <Button title="Selanjutnya" onPress={updateBiodata} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: Colors.Blue500,
  },
  container: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: Colors.Blue50,
    borderRadius: 10,
    gap: 12,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    alignSelf: "flex-start",
    color: Colors.Blue800,
  },
  desc: {
    fontSize: 16,
    marginBottom: 20,
    fontStyle: "italic",
    alignSelf: "flex-start",
    color: Colors.Blue500,
  },
  label: {
    marginBottom: 5,
    alignSelf: "flex-start",
  },
});
