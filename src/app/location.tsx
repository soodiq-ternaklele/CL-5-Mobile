
import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import * as Location from "expo-location";

export default function LocationScreen() {

  // 2.1 STATE SECTION
  const [location, setLocation] =
    useState<Location.LocationObject | null>(null);

  
  async function getLocation() {
    try {
      // Meminta izin lokasi
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      // Memeriksa permission
      if (status !== "granted") {
        Alert.alert("Permission Denied");
        return;
      }

      
      const currentLocation =
        await Location.getCurrentPositionAsync({});

      // Menyimpan hasil lokasi
      setLocation(currentLocation);

    } catch (error) {
      Alert.alert("Error", "Gagal mengambil lokasi.");
    }
  }

  // 2.3 MAIN RENDER SECTION
  return (
    <View style={styles.container}>

      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>
        Location / GPS
      </Text>

      <Text style={styles.subtitle}>
        Tekan tombol untuk mencari lokasi perangkat anda.
        </Text>

      {/* 4.2 GET LOCATION BUTTON */}
      <Pressable
        style={styles.button}
        onPress={getLocation}
      >
        <Text style={styles.buttonText}>
          Ambil Lokasi
        </Text>
      </Pressable>

      {/* 4.3 LOCATION RESULTS */}
      {location && (
        <View style={styles.result}>

          {/* 5.1 LATITUDE */}
          <Text style={styles.label}>Latitude</Text>
          <Text style={styles.value}>
            {location.coords.latitude}
          </Text>

          {/* 5.2 LONGITUDE */}
          <Text style={styles.label}>Longitude</Text>
          <Text style={styles.value}>
            {location.coords.longitude}
          </Text>

          {/* 5.3 ACCURACY */}
          <Text style={styles.label}>Accuracy</Text>
          <Text style={styles.value}>
            {location.coords.accuracy ?? "Tidak diketahui"} meter
          </Text>

        </View>
      )}

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#F4F5F2",
  },

  title: {
    fontSize: 27,
    fontWeight: "700",
    color: "#202A28",
    marginBottom: 25,
    letterSpacing: -0.5,
  },

  button: {
    backgroundColor: "#285B51",
    paddingVertical: 17,
    borderRadius: 11,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  result: {
    marginTop: 25,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E3E7E2",
  },

  label: {
    color: "#89918C",
    fontSize: 13,
    marginTop: 12,
    marginBottom: 4,
  },

  value: {
    color: "#2d403a",
    fontWeight: "700",
    fontSize: 16,
  },
});
 