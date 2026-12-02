import { useEffect } from 'react';
import { type DimensionValue, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Card } from '@/components/ui/card';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SkeletonProps = {
  width?: DimensionValue;
  height?: number;
  radius?: number;
};

/** Bloco que pulsa enquanto o conteúdo real carrega. */
export function Skeleton({ width = '100%', height = 14, radius = 8 }: SkeletonProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reducedMotion) return;
    opacity.set(
      withRepeat(withTiming(0.45, { duration: 800, easing: Easing.inOut(Easing.ease) }), -1, true),
    );
  }, [opacity, reducedMotion]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <Animated.View
      style={[
        { width, height, borderRadius: radius, backgroundColor: theme.backgroundSelected },
        animatedStyle,
      ]}
    />
  );
}

/** Silhueta do JobCard, com as mesmas medidas, para não "pular" quando os dados chegam. */
export function JobCardSkeleton() {
  return (
    <Card accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={styles.top}>
        <Skeleton width={44} height={44} radius={12} />
        <View style={styles.titleBlock}>
          <Skeleton width="80%" height={16} />
          <Skeleton width="45%" height={12} />
        </View>
      </View>
      <Skeleton width="70%" height={12} />
      <Skeleton width="40%" height={12} />
      <View style={styles.footer}>
        <Skeleton width={96} height={24} radius={999} />
        <Skeleton width={56} height={12} />
      </View>
    </Card>
  );
}

/** Lista de skeletons com rótulo acessível único. */
export function JobListSkeleton({ count = 3, label }: { count?: number; label: string }) {
  return (
    <View accessible accessibilityLabel={label} style={styles.list}>
      {Array.from({ length: count }, (_, index) => (
        <JobCardSkeleton key={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  titleBlock: {
    flex: 1,
    gap: Spacing.two,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
  list: {
    gap: Spacing.three,
  },
});
