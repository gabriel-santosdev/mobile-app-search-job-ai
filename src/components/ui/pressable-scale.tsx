import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { haptics, type HapticKind } from '@/lib/haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SPRING = { damping: 18, stiffness: 420, mass: 0.6 };

type PressableScaleProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
  /** Escala enquanto pressionado. Valores menores dão um "afundar" mais forte. */
  scaleTo?: number;
  /** Feedback tátil disparado no toque. */
  haptic?: HapticKind | 'none';
};

/** Pressable que encolhe com mola ao ser pressionado e vibra levemente no toque. */
export function PressableScale({
  scaleTo = 0.97,
  haptic = 'light',
  style,
  onPressIn,
  onPressOut,
  onPress,
  ...props
}: PressableScaleProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <AnimatedPressable
      {...props}
      onPressIn={(event) => {
        scale.set(withSpring(scaleTo, SPRING));
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.set(withSpring(1, SPRING));
        onPressOut?.(event);
      }}
      onPress={(event) => {
        if (haptic !== 'none') haptics[haptic]();
        onPress?.(event);
      }}
      style={[style, animatedStyle]}
    />
  );
}
