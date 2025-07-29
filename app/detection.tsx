import { CameraView, useCameraPermissions } from "expo-camera";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { Colors } from "@/constant/Colors";

export default function Camera() {
  const router = useRouter();
  const [torch, setTorch] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState<CameraView | null>(null);
  const [uri, setUri] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

const analyzeImage = async (imageUri: string) => {
  try {
    const formData = new FormData();

    const uriParts = imageUri.split('/');
    const fileName = uriParts[uriParts.length - 1];

    formData.append("image", {
      uri: imageUri,
      type: 'image/png',
      name: fileName,
    } as any);

    console.log("Sending image:", imageUri);

    const serverUrl = "http://192.168.1.13:3000/analyze";

    const response = await fetch(serverUrl, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};

  const takePhoto = async () => {
    if (!cameraRef) {
      console.error("Camera reference is not set");
      return;
    }
    const photo = await cameraRef.takePictureAsync();
    setUri(photo?.uri ?? null);
  };

  const renderPicture = () => {
    return (
      <SafeAreaView style={styles.container}>
        <Image
          source={{ uri: uri ?? undefined }}
          style={styles.fullScreenImage}
        />
        {isAnalyzing && (
          <View style={styles.loadingOverlay}>
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.Blue500} />
              <Text style={styles.loadingText}>Analisis Makananmu...</Text>
              <Text style={styles.loadingSubText}>
                Mohon tunggu sementara kami mengidentifikasi nutrisi
              </Text>
            </View>
          </View>
        )}
        {!isAnalyzing && (
          <View style={styles.bottomButtonContainer}>
            <TouchableOpacity
              style={styles.bottomButton}
              onPress={() => setUri(null)}
            >
              <Text style={styles.buttonText}>Ambil Foto Lagi</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.bottomButton}
              disabled={isAnalyzing}
              onPress={() => {
                if (!uri) {
                  alert("Silakan ambil foto terlebih dahulu");
                  return;
                }

                setIsAnalyzing(true);

                analyzeImage(uri)
                  .then((results) => {
                    router.push({
                      pathname: "/scanning",
                      params: { results: JSON.stringify(results) },
                    });
                  })
                  .catch((error) => {
                    alert("Gagal menganalisis gambar. Silakan coba lagi.");
                  })
                  .finally(() => {
                    setIsAnalyzing(false);
                  });
              }}
            >
              <Text style={styles.buttonText}>
                {isAnalyzing ? "Menganalisis..." : "Simpan dan Lanjutkan"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    );
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setUri(result.assets[0].uri);
    }
  };

  const renderCamera = () => {
    return (
      <SafeAreaView style={styles.container}>
        <CameraView
          style={styles.camera}
          facing="back"
          ref={(ref) => setCameraRef(ref)}
          enableTorch={torch}
        >
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.pickImageButton}
              onPress={pickImage}
            >
              <Ionicons name="image" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={takePhoto}>
              <View style={styles.captureButton} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.flashButton}
              onPress={() => setTorch(torch === false ? true : false)}
            >
              <Ionicons name="flash-sharp" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </CameraView>
      </SafeAreaView>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {uri ? renderPicture() : renderCamera()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  fullScreenImage: {
    flex: 1,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  bottomButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 16,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  bottomButton: {
    backgroundColor: Colors.Blue500,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.White,
    fontSize: 16,
    fontWeight: "bold",
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    padding: 16,
    width: "100%",
    height: "15%",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  pickImageButton: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.White,
  },
  captureButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.Blue500,
  },
  flashButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.White,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    padding: 30,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.Blue500,
    marginTop: 16,
    textAlign: "center",
  },
  loadingSubText: {
    fontSize: 14,
    color: Colors.Grey,
    marginTop: 8,
    textAlign: "center",
  },
});
