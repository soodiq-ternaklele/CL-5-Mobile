import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";

export default function CameraScreen() {

  // 2.1 STATE SECTION
  const [permission, requestPermission] =
    useCameraPermissions();

  const [facing, setFacing] =
    useState<"back" | "front">("back");

  // 2.2 FUNCTION SECTION
  function toggleCameraFacing() {
    setFacing(current =>
      current === "back" ? "front" : "back"
    );
  }

  // 2.3 CONDITIONAL RENDERING

  // Memeriksa status permission
  if (!permission) {
    return (
      <View style={styles.messageContainer}>
        <ActivityIndicator size="large" />
        <Text>Memeriksa permission kamera...</Text>
      </View>
    );
  }

  // Permission belum diberikan
  if (!permission.granted) {
    return (
      <View style={styles.messageContainer}>

        <Text style={styles.title}>
          Aplikasi membutuhkan akses kamera
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => {
            void requestPermission();
          }}
        >
          <Text style={styles.buttonText}>
            Izinkan Kamera
          </Text>
        </Pressable>

      </View>
    );
  }

  // 2.4 MAIN RENDERING
  return (
    <View style={styles.container}>

      {/* MENAMPILKAN KAMERA */}
      <CameraView
        style={styles.camera}
        facing={facing}
      />

      {/* BUTTON GANTI KAMERA */}
      <View style={styles.controls}>

        <Text style={styles.cameraLabel}>
          Kamera {facing === "back" ? "Belakang" : "Depan"}
        </Text>

        <Pressable
          style={styles.button}
          onPress={toggleCameraFacing}
        >
          <Text style={styles.buttonText}>
            Ganti Kamera
          </Text>
        </Pressable>

      </View>

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#17201D",
  },

  camera: {
    flex: 1,
  },

  controls: {
    paddingHorizontal: 24,
    paddingVertical: 22,
    backgroundColor: "#17201D",
  },

  cameraLabel: {
    color: "#E8EDE9",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#DCE9E1",
    paddingVertical: 16,
    borderRadius: 11,
    alignItems: "center",
  },

  buttonText: {
    color: "#23483E",
    fontSize: 15,
    fontWeight: "700",
  },

  messageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
    backgroundColor: "#F4F5F2",
    gap: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#26332F",
    textAlign: "center",
  },
});
