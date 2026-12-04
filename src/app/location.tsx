import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import * as Location from "expo-location";

import { Screen } from "@/components/screen";
import { Gradients, Palette, Radii } from "@/constants/palette";

type InfoRowProps = {
  label: string;
  value: string;
  isLast?: boolean;
};

function InfoRow({ label, value, isLast = false }: InfoRowProps) {
  return (
    <View style={[styles.row, !isLast && styles.rowDivider]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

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

    } catch {
      Alert.alert("Error", "Gagal mengambil lokasi.");
    }
  }

  // 2.3 MAIN RENDER SECTION
  return (
    <Screen scroll topInset={false}>

      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>
        Location / GPS
      </Text>

      <Text style={styles.subtitle}>
        Tekan tombol untuk mencari lokasi perangkat anda.
      </Text>

      {/* 4.2 GET LOCATION BUTTON */}
      <Pressable
        style={({ pressed }) => [
          styles.primaryButton,
          pressed && styles.pressed,
        ]}
        onPress={getLocation}
      >
        <Text style={styles.primaryButtonText}>
          Ambil Lokasi
        </Text>
      </Pressable>

      {/* 4.3 LOCATION RESULTS */}
      {location && (
        <Animated.View entering={FadeInDown.duration(450)} style={styles.result}>

          <View style={styles.resultHeader}>
            <View style={styles.resultIcon}>
              <Text style={styles.resultIconText}>📍</Text>
            </View>
            <Text style={styles.resultTitle}>Koordinat Perangkat</Text>
          </View>

          {/* 5.1 LATITUDE */}
          <InfoRow
            label="Latitude"
            value={location.coords.latitude.toFixed(5)}
          />

          {/* 5.2 LONGITUDE */}
          <InfoRow
            label="Longitude"
            value={location.coords.longitude.toFixed(5)}
          />

          {/* 5.3 ACCURACY */}
          <InfoRow
            label="Accuracy"
            value={
              location.coords.accuracy != null
                ? `${Math.round(location.coords.accuracy)} meter`
                : "Tidak diketahui"
            }
            isLast
          />

        </Animated.View>
      )}

    </Screen>
  );
}


const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: Palette.text,
    letterSpacing: -0.8,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: Palette.textMuted,
    marginBottom: 24,
    maxWidth: 300,
  },

  primaryButton: {
    backgroundColor: Palette.violet,
    backgroundImage: Gradients.primary,
    paddingVertical: 17,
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

  result: {
    marginTop: 24,
    padding: 20,
    backgroundColor: Palette.glass,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Palette.border,
  },

  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },

  resultIcon: {
    width: 34,
    height: 34,
    borderRadius: Radii.tile,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Palette.glassStrong,
  },

  resultIconText: {
    fontSize: 16,
  },

  resultTitle: {
    color: Palette.text,
    fontSize: 15,
    fontWeight: "700",
  },

  row: {
    paddingVertical: 13,
  },

  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },

  label: {
    color: Palette.textFaint,
    fontSize: 12,
    letterSpacing: 0.4,
    marginBottom: 5,
    textTransform: "uppercase",
  },

  value: {
    color: Palette.text,
    fontWeight: "700",
    fontSize: 17,
  },
});
