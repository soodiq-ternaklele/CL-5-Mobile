import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import * as DocumentPicker from "expo-document-picker";

import { Screen } from "@/components/screen";
import { Gradients, Palette, Radii } from "@/constants/palette";

function formatSize(bytes?: number) {
  if (bytes === undefined) return "Tidak diketahui";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export default function DocumentScreen() {

  // 2.1 STATE SECTION
  const [document, setDocument] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);

  // 2.2 FUNCTION SECTION
  async function pickDocument() {
    try {
      // Membuka document picker
      const result =
        await DocumentPicker.getDocumentAsync({});

      // Memeriksa apakah user membatalkan
      if (!result.canceled) {
        // Mengambil dokumen pertama
        setDocument(result.assets[0]);
      }

    } catch {
      Alert.alert("Error", "Gagal memilih dokumen.");
    }
  }

  // 2.3 MAIN RENDER SECTION
  return (
    <Screen scroll topInset={false}>

      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>
        Document Access
      </Text>

      <Text style={styles.subtitle}>
        Pilih dokumen dari perangkat untuk melihat informasinya.
      </Text>

      {/* 4.2 PICK DOCUMENT BUTTON */}
      <Pressable
        style={({ pressed }) => [
          styles.picker,
          pressed && styles.pressed,
        ]}
        onPress={pickDocument}
      >
        <View style={styles.pickerIcon}>
          <Text style={styles.pickerIconText}>📄</Text>
        </View>
        <Text style={styles.pickerTitle}>Pilih Dokumen</Text>
        <Text style={styles.pickerHint}>PDF, DOCX, gambar, dan lainnya</Text>
      </Pressable>

      {/* 4.3 DOCUMENT INFORMATION */}
      {document && (
        <Animated.View entering={FadeInDown.duration(450)} style={styles.result}>

          <View style={styles.resultHeader}>
            <View style={styles.fileBadge}>
              <Text style={styles.fileBadgeText}>FILE</Text>
            </View>
            <Text style={styles.fileName} numberOfLines={2}>
              {document.name}
            </Text>
          </View>

          {/* 6.1 FILE NAME */}
          <InfoRow label="Nama File" value={document.name} />

          {/* 6.2 FILE SIZE */}
          <InfoRow label="Ukuran File" value={formatSize(document.size)} />

          {/* 6.3 FILE MIME TYPE */}
          <InfoRow label="MIME Type" value={document.mimeType ?? "Tidak diketahui"} />

          {/* 6.4 FILE URI */}
          <View style={[styles.row, styles.lastRow]}>
            <Text style={styles.label}>File URI</Text>
            <Text style={styles.uri}>{document.uri}</Text>
          </View>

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

  picker: {
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: Radii.card,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: Palette.borderStrong,
    backgroundColor: Palette.glass,
    gap: 6,
  },

  pressed: {
    opacity: 0.82,
  },

  pickerIcon: {
    width: 54,
    height: 54,
    borderRadius: Radii.tile,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Palette.glassStrong,
    marginBottom: 6,
  },

  pickerIconText: {
    fontSize: 24,
  },

  pickerTitle: {
    color: Palette.text,
    fontSize: 16,
    fontWeight: "700",
  },

  pickerHint: {
    color: Palette.textFaint,
    fontSize: 12,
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
    gap: 12,
    paddingBottom: 14,
    marginBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },

  fileBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Palette.violet,
    backgroundImage: Gradients.violet,
  },

  fileBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  fileName: {
    flex: 1,
    color: Palette.text,
    fontSize: 15,
    fontWeight: "700",
  },

  row: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },

  lastRow: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },

  label: {
    color: Palette.textFaint,
    fontSize: 12,
    letterSpacing: 0.4,
    marginBottom: 5,
    textTransform: "uppercase",
  },

  value: {
    fontSize: 15,
    fontWeight: "600",
    color: Palette.text,
  },

  uri: {
    fontSize: 12,
    color: Palette.textMuted,
    lineHeight: 19,
  },
});
