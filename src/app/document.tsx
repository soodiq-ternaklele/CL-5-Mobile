
import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import * as DocumentPicker from "expo-document-picker";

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

    } catch (error) {
      Alert.alert("Error", "Gagal memilih dokumen.");
    }
  }

  // 2.3 MAIN RENDER SECTION
  return (
    <View style={styles.container}>

      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>
        Document Access
      </Text>

      {/* 4.2 PICK DOCUMENT BUTTON */}
      <Pressable
        style={styles.button}
        onPress={pickDocument}
      >
        <Text style={styles.buttonText}>
          Pilih Dokumen
        </Text>
      </Pressable>

      {/* 4.3 DOCUMENT INFORMATION */}
      {document && (
        <View style={styles.result}>

          {/* 6.1 FILE NAME */}
          <Text style={styles.label}>
            Nama File
          </Text>

          <Text style={styles.value}>
            {document.name}
          </Text>

          {/* 6.2 FILE SIZE */}
          <Text style={styles.label}>
            Ukuran File
          </Text>

          <Text style={styles.value}>
            {document.size !== undefined
              ? `${document.size} bytes`
              : "Tidak diketahui"}
          </Text>

          {/* 6.3 FILE MIME TYPE */}
          <Text style={styles.label}>
            MIME Type
          </Text>

          <Text style={styles.value}>
            {document.mimeType ?? "Tidak diketahui"}
          </Text>

          {/* 6.4 FILE URI */}
          <Text style={styles.label}>
            File URI
          </Text>

          <Text style={styles.uri}>
            {document.uri}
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
    backgroundColor: "#FFFFFF",
    padding: 20,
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
    fontSize: 15,
    fontWeight: "600",
    color: "#26332F",
  },

  uri: {
    fontSize: 12,
    color: "#55736A",
    marginTop: 5,
    lineHeight: 19,
  },
});
