
import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

import * as Location from "expo-location";

export default function LocationScreen() {

  // 2.1 STATE SECTION
  const [location, setLocation] =
    useState<Location.LocationObject | null>(null);

  const [loading, setLoading] = useState(false);

  // 2.2 FUNCTION SECTION
  async function getLocation() {
    try {
      setLoading(true);

      // Meminta izin lokasi
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      // Memeriksa izin
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Izin lokasi ditolak.");
        return;
      }

      // Mengambil lokasi perangkat
      const currentLocation =
        await Location.getCurrentPositionAsync({});

      // Menyimpan hasil lokasi
      setLocation(currentLocation);

    } catch (error) {
      Alert.alert("Error", "Gagal mengambil lokasi.");
    } finally {
      setLoading(false);
    }
  }

  // 2.3 MAIN RENDER SECTION
  return (
    <View style={styles.container}>

      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>
        Location / GPS
      </Text>

      {/* 4.2 GET LOCATION BUTTON */}
      <Pressable
        style={styles.button}
        onPress={getLocation}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Mengambil Lokasi..." : "Ambil Lokasi"}
        </Text>
      </Pressable>

      {loading && <ActivityIndicator size="large" />}

      {/* 4.3 LOCATION RESULTS */}
      {location && (
        <View style={styles.result}>

          <Text style={styles.label}>Latitude</Text>
          <Text style={styles.value}>
            {location.coords.latitude}
          </Text>

          <Text style={styles.label}>Longitude</Text>
          <Text style={styles.value}>
            {location.coords.longitude}
          </Text>

          <Text style={styles.label}>Accuracy</Text>
          <Text style={styles.value}>
            {location.coords.accuracy ?? "Tidak diketahui"} meter
          </Text>

        </View>
      )}

    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 25,
  },
  button: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  result: {
    marginTop: 25,
    padding: 18,
    backgroundColor: "#fff",
    borderRadius: 10,
  },
  label: {
    color: "#777",
    marginTop: 10,
  },
  value: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
