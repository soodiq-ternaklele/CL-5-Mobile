import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
return (
    <View style={styles.container}>
    <Text style={styles.title}>Native Device Access</Text>

    <Text style={styles.subtitle}>
        Contoh akses fitur perangkat menggunakan Expo
    </Text>

    <Pressable
        style={styles.button}
        onPress={() => router.push("/camera")}
    >
        <Text style={styles.buttonText}> Camera</Text>
    </Pressable>

    <Pressable
        style={styles.button}
        onPress={() => router.push("/location")}
    >
        <Text style={styles.buttonText}> Location / GPS</Text>
    </Pressable>

    <Pressable
        style={styles.button}
        onPress={() => router.push("/document")}
    >
        <Text style={styles.buttonText}> Document Picker</Text>
    </Pressable>
    </View>
);
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
    backgroundColor: "#F4F5F2",
  },

  title: {
    fontSize: 50,
    fontWeight: "700",
    color: "#202A28",
    marginBottom: 10,
    letterSpacing: -0.9,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    color: "#0e100f",
    marginBottom: 35,
    maxWidth: 290,
  },

  button: {
    backgroundColor: "#717171",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E3E7E2",
  },

  buttonText: {
    color: "#fdfdfd",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
  },
});
