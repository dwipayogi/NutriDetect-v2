import { useState, useCallback } from "react";
import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import { useSignIn } from "@clerk/clerk-expo";

import Input from "@/components/input";
import Button from "@/components/button";

import { Colors } from "@/constant/Colors";

const image = require("@/assets/images/icon.png");

export default function Masuk() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSignInPress = useCallback(async () => {
    if (!isLoaded) return;

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/");
      } else {
        setError("Login gagal. Silakan periksa email dan password Anda.");
      }
    } catch (err) {
      setError("Login gagal. Silakan periksa email dan password Anda.");
    }
  }, [isLoaded, emailAddress, password]);

  return (
    <SafeAreaView style={styles.container}>
      <Image source={image} style={styles.image} />
      <View style={{ alignItems: "center", width: "100%" }}>
        <Text style={styles.title}>NutriDetect</Text>
        <Text style={styles.tagline}>"Detect Your Food Nutrition Easily"</Text>
      </View>

      <View style={{ width: "100%" }}>
        <Text style={styles.label}>Email</Text>
        <Input
          placeholder="Masukkan email"
          value={emailAddress}
          onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
        />
      </View>

      <View style={{ width: "100%" }}>
        <Text style={styles.label}>Password</Text>
        <Input
          placeholder="Masukkan password"
          value={password}
          secureTextEntry
          onChangeText={(password) => setPassword(password)}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Masuk" onPress={onSignInPress} />

      <Text style={styles.footer}>
        Belum memiliki akun?{" "}
        <Link href="/(auth)/daftar" style={styles.link}>
          Daftar
        </Link>
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.Blue50,
    padding: 20,
    gap: 20,
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: Colors.Blue500,
  },
  tagline: {
    fontSize: 16,
    marginBottom: 20,
    fontStyle: "italic",
    color: Colors.Blue500,
  },
  label: {
    alignSelf: "flex-start",
    fontSize: 16,
    marginBottom: 5,
    color: Colors.Blue400,
    fontWeight: "bold",
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
  footer: {
    color: Colors.Blue500,
  },
  link: {
    color: Colors.Blue600,
    fontWeight: "bold",
  },
});
