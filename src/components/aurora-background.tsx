import { useEffect } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { GrainGradient } from '@/components/ui/grain';
import { Palette } from '@/constants/palette';

type BlobProps = {
  /** RGB triplet, contoh: "255, 77, 141". */
  color: string;
  size: number;
  dx: number;
  dy: number;
  duration: number;
  style: ViewStyle;
};

function Blob({ color, size, dx, dy, duration, style }: BlobProps) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0.5);

  useEffect(() => {
    if (reduceMotion) {
      progress.value = 0.5;
      return;
    }

    progress.value = withRepeat(
      withTiming(1, { duration, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );

    return () => cancelAnimation(progress);
  }, [duration, progress, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (progress.value - 0.5) * dx },
      { translateY: (progress.value - 0.5) * dy },
      { scale: 0.94 + progress.value * 0.14 },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.blob,
        style,
        {
          width: size,
          height: size,
          backgroundImage: `radial-gradient(circle, rgba(${color}, 0.62) 0%, rgba(${color}, 0.24) 42%, rgba(${color}, 0) 72%)`,
        },
        animatedStyle,
      ]}
    />
  );
}

/**
 * Background dekoratif: gradient gelap + blob warna yang bergerak pelan.
 * Tidak menangkap sentuhan dan tidak menyentuh logika layar.
 */
export function AuroraBackground() {
  return (
    <View pointerEvents="none" style={styles.root}>
      <GrainGradient
        colors={[
          Palette.background,
          Palette.pink,
          Palette.cyan,
          Palette.violet,
          Palette.mint,
        ]}
        grain={0.32}
        style={styles.base}
      />
      <Blob
        color="255, 77, 141"
        size={430}
        dx={46}
        dy={34}
        duration={19000}
        style={{ top: -140, left: -110 }}
      />
      <Blob
        color="59, 224, 255"
        size={390}
        dx={-40}
        dy={46}
        duration={22000}
        style={{ top: -80, right: -130 }}
      />
      <Blob
        color="139, 92, 246"
        size={470}
        dx={38}
        dy={-40}
        duration={25000}
        style={{ bottom: -190, left: -70 }}
      />
      <Blob
        color="46, 230, 197"
        size={320}
        dx={-30}
        dy={28}
        duration={20000}
        style={{ bottom: 30, right: -100 }}
      />
      <View style={[StyleSheet.absoluteFill, styles.scrim]} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Palette.background,
    overflow: 'hidden',
  },
  base: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Palette.background,
  },
  blob: {
    position: 'absolute',
  },
  scrim: {
    backgroundColor: 'rgba(4, 7, 16, 0.34)',
  },
});
