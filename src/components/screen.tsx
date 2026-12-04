import { type PropsWithChildren } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuroraBackground } from '@/components/aurora-background';

type ScreenProps = PropsWithChildren<{
  /** Pakai ScrollView agar konten aman di layar kecil. */
  scroll?: boolean;
  /** Set false jika layar sudah punya header native. */
  topInset?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}>;

/**
 * Pembungkus tampilan: background aurora + padding aman.
 * Hanya mengatur visual, tidak mengubah isi atau perilaku layar.
 */
export function Screen({ children, scroll = false, topInset = true, contentStyle }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const padding = {
    paddingTop: (topInset ? insets.top : 0) + 20,
    paddingBottom: insets.bottom + 28,
    paddingHorizontal: 24,
  };

  return (
    <View style={styles.root}>
      <AuroraBackground />
      {scroll ? (
        <ScrollView
          contentContainerStyle={[styles.grow, padding, contentStyle]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.grow, padding, contentStyle]}>{children}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  grow: {
    flexGrow: 1,
  },
});
