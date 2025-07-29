import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import { useSignUp } from "@clerk/clerk-expo";

import Input from "@/components/input";
import Button from "@/components/button";

import { Colors } from "@/constant/Colors";

const image = require("@/assets/images/icon.png");

export default function Masuk() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [userName, setUserName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return;

    // Start sign-up process using email and password provided
    try {
      await signUp.create({
        username: userName,
        emailAddress,
        password,
      });

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      // Set 'pendingVerification' to true to display second form
      // and capture OTP code
      setPendingVerification(true);
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  };

  // Handle submission of verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return;

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        fetch("https://nutridetect-api.vercel.app/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: userName,
            email: emailAddress,
          }),
        });
        router.replace("/biodata");
      } else {
        // If the status is not complete, check why. User may need to
        // complete further steps.
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  };

  if (pendingVerification) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Verifikasi Email</Text>
        <Input
          value={code}
          placeholder="Masukkan kode verifikasi"
          onChangeText={(code) => setCode(code)}
        />
        <Button title="Verifikasi" onPress={onVerifyPress} />
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} />
      <View style={{ alignItems: "center", width: "100%" }}>
        <Text style={styles.title}>NutriDetect</Text>
        <Text style={styles.tagline}>"Detect Your Food Nutrition Easily"</Text>
      </View>

      <View style={{ width: "100%" }}>
        <Text style={styles.label}>Username</Text>
        <Input
          value={userName}
          placeholder="Masukkan username"
          onChangeText={(userName) => setUserName(userName)}
        />
      </View>

      <View style={{ width: "100%" }}>
        <Text style={styles.label}>Email</Text>
        <Input
          value={emailAddress}
          placeholder="Masukkan email"
          onChangeText={(email) => setEmailAddress(email)}
        />
      </View>

      <View style={{ width: "100%" }}>
        <Text style={styles.label}>Password</Text>
        <Input
          value={password}
          placeholder="Masukkan password"
          secureTextEntry
          onChangeText={(password) => setPassword(password)}
        />
      </View>

      <Button title="Continue" onPress={onSignUpPress} />

      <Text style={styles.footer}>
        Sudah memiliki akun?{" "}
        <Link href="/masuk" style={styles.link}>
          Masuk
        </Link>
      </Text>
    </View>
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
  footer: {
    color: Colors.Blue500,
  },
  link: {
    color: Colors.Blue600,
    fontWeight: "bold",
  },
});
