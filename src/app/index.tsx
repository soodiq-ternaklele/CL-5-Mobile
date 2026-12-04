import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { Screen } from "@/components/screen";
import { Gradients, Palette, Radii } from "@/constants/palette";

const FEATURES = [
  {
    key: "camera",
    title: "Camera",
    description: "Ambil foto dengan kamera perangkat",
    icon: "📸",
    gradient: Gradients.pink,
    route: "/camera",
  },
  {
    key: "location",
    title: "Location / GPS",
    description: "Baca koordinat lokasi perangkat",
    icon: "📍",
    gradient: Gradients.cyan,
    route: "/location",
  },
  {
    key: "document",
    title: "Document Picker",
    description: "Pilih dan lihat informasi dokumen",
    icon: "📑",
    gradient: Gradients.mint,
    route: "/document",
  },
] as const;

export default function HomeScreen() {
  return (
    <Screen scroll>
      <View style={styles.hero}>
        <View style={styles.pill}>
          <View style={styles.pillDot} />
          <Text style={styles.pillText}>DEVICE ACCESS</Text>
        </View>

        <Text style={styles.title}>
          Native{"\n"}
          <Text style={styles.titleAccent}>Device Access</Text>
        </Text>

        <Text style={styles.subtitle}>
          Contoh akses fitur perangkat menggunakan Expo
        </Text>
      </View>

      <View style={styles.list}>
        {FEATURES.map((feature, index) => (
          <Animated.View
            key={feature.key}
            entering={FadeInDown.delay(120 + index * 90).duration(520)}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={feature.title}
              onPress={() => router.push(feature.route)}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <View
                style={[
                  styles.iconTile,
                  { backgroundColor: Palette.violet, backgroundImage: feature.gradient },
                ]}
              >
                <Text style={styles.icon}>{feature.icon}</Text>
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{feature.title}</Text>
                <Text style={styles.cardText}>{feature.description}</Text>
              </View>

              <Text style={styles.chevron}>›</Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <Animated.Text entering={FadeInDown.delay(480).duration(520)} style={styles.footer}>
        Lorep ipsum · React Native Expo 2026
      </Animated.Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 16,
    paddingBottom: 36,
  },
  pill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.glass,
    marginBottom: 20,
  },
  pillDot: {
    width: 7,
    height: 7,
    borderRadius: Radii.pill,
    backgroundColor: Palette.mint,
  },
  pillText: {
    color: Palette.textMuted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.1,
  },
  title: {
    color: Palette.text,
    fontSize: 48,
    lineHeight: 52,
    fontWeight: "800",
    letterSpacing: -1.6,
    marginBottom: 14,
  },
  titleAccent: {
    color: Palette.cyan,
  },
  subtitle: {
    color: Palette.textMuted,
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 290,
  },
  list: {
    gap: 14,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.glass,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
  iconTile: {
    width: 52,
    height: 52,
    borderRadius: Radii.tile,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 24,
  },
  cardBody: {
    flex: 1,
    gap: 3,
  },
  cardTitle: {
    color: Palette.text,
    fontSize: 17,
    fontWeight: "700",
  },
  cardText: {
    color: Palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  chevron: {
    color: Palette.textFaint,
    fontSize: 28,
    lineHeight: 28,
    marginTop: -3,
  },
  footer: {
    marginTop: 32,
    textAlign: "center",
    color: Palette.textFaint,
    fontSize: 12,
    letterSpacing: 0.4,
  },
});
