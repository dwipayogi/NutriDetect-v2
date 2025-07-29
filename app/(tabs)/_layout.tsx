import { View, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { Tabs } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";
import { Redirect, router } from "expo-router";

import { Colors } from "@/constant/Colors";

export default function TabsLayout() {
  const { isSignedIn } = useAuth();

  if (!isSignedIn) {
    return <Redirect href={"/masuk"} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.Blue700,
        tabBarInactiveTintColor: Colors.Black,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: Colors.Blue50,
          borderWidth: 0,
          height: 60,
          paddingTop: 8,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "home",
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="riwayat"
        options={{
          title: "riwayat",
          tabBarIcon: ({ color }) => (
            <Feather name="book" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="camera"
        options={{
          title: "camera",
          tabBarButton: () => (
            <TouchableOpacity style={styles.cameraButton} onPress={() => {router.push("/detection")}}>
              <View style={styles.cameraIconContainer}>
                <Feather name="camera" size={32} color={Colors.White} />
              </View>
            </TouchableOpacity>
          ),
        }}
      />
      <Tabs.Screen
        name="rekomendasi"
        options={{
          title: "rekomendasi",
          tabBarIcon: ({ color }) => (
            <Feather name="search" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="chatbot"
        options={{
          title: "chatbot",
          tabBarIcon: ({ color }) => (
            <Feather name="message-square" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  cameraButton: {
    top: -16,
    justifyContent: "center",
    alignItems: "center",
  },
  cameraIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: Colors.Blue700,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
});
