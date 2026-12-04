import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";

import { Screen } from "@/components/screen";
import { Gradients, Palette, Radii } from "@/constants/palette";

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
      <Screen topInset={false} contentStyle={styles.center}>
        <ActivityIndicator size="large" color={Palette.cyan} />
        <Text style={styles.message}>Memeriksa permission kamera...</Text>
      </Screen>
    );
  }

  // Permission belum diberikan
  if (!permission.granted) {
    return (
      <Screen topInset={false} contentStyle={styles.center}>
        <View style={styles.permissionCard}>

          <Text style={styles.title}>
            Aplikasi membutuhkan akses kamera
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.pressed,
            ]}
            onPress={() => {
              void requestPermission();
            }}
          >
            <Text style={styles.primaryButtonText}>
              Izinkan Kamera
            </Text>
          </Pressable>

        </View>
      </Screen>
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
      <View pointerEvents="box-none" style={styles.overlay}>
        <View style={styles.controlPanel}>

          <Text style={styles.cameraLabel}>
            Kamera {facing === "back" ? "Belakang" : "Depan"}
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.pressed,
            ]}
            onPress={toggleCameraFacing}
          >
            <Text style={styles.primaryButtonText}>
              Ganti Kamera
            </Text>
          </Pressable>

        </View>
      </View>

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },

  camera: {
    flex: 1,
  },

  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
  },

  controlPanel: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: "rgba(8, 12, 24, 0.72)",
    gap: 14,
  },

  cameraLabel: {
    color: Palette.text,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  primaryButton: {
    backgroundColor: Palette.violet,
    backgroundImage: Gradients.primary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: Radii.button,
    alignItems: "center",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
  },

  message: {
    color: Palette.textMuted,
    fontSize: 14,
  },

  permissionCard: {
    width: "100%",
    maxWidth: 340,
    padding: 24,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.glass,
    gap: 20,
  },

  title: {
    fontSize: 19,
    lineHeight: 27,
    fontWeight: "700",
    color: Palette.text,
    textAlign: "center",
  },
});
