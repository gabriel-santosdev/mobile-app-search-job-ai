import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useCountUp } from '@/hooks/use-count-up';
import { useTheme } from '@/hooks/use-theme';
import { getScoreTone } from '@/utils/score';

type ScoreRingProps = {
  score: number;
  size?: number;
};

export function ScoreRing({ score, size = 96 }: ScoreRingProps) {
  const theme = useTheme();
  const tone = getScoreTone(score);
  const displayed = useCountUp(score);

  return (
    <View
      accessibilityLabel={`Nota ATS ${score} de 100`}
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: theme[tone.color],
          backgroundColor: theme[tone.background],
        },
      ]}>
      <ThemedText style={[styles.score, { fontSize: size * 0.32, lineHeight: size * 0.38 }]}>
        {displayed}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        de 100
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderWidth: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  score: {
    fontWeight: 700,
  },
});
