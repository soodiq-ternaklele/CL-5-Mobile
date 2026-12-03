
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
      if (result.canceled) {
        return;
      }

      // Mengambil dokumen pertama
      const selectedDocument = result.assets[0];

      // Menyimpan dokumen ke state
      setDocument(selectedDocument);

    } catch (error) {
      Alert.alert("Error", "Gagal memilih dokumen.");
    }
  }

  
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
          <Text style={styles.label}>Nama File</Text>
          <Text style={styles.value}>
            {document.name}
          </Text>

          {/* 6.2 FILE SIZE */}
          <Text style={styles.label}>Ukuran File</Text>
          <Text style={styles.value}>
            {document.size !== undefined
              ? `${document.size} bytes`
              : "Tidak diketahui"}
          </Text>

          {/* 6.3 FILE MIME TYPE */}
          <Text style={styles.label}>MIME Type</Text>
          <Text style={styles.value}>
            {document.mimeType ?? "Tidak diketahui"}
          </Text>

          {/* 6.4 FILE URI */}
          <Text style={styles.label}>File URI</Text>
          <Text style={styles.uri}>
            {document.uri}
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
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 10,
  },
  label: {
    color: "#777",
    marginTop: 10,
  },
  value: {
    fontSize: 15,
    fontWeight: "bold",
  },
  uri: {
    fontSize: 12,
    marginTop: 5,
  },
});
