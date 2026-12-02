import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { getScoreTone } from '@/utils/score';

export function MatchBadge({ match }: { match: number }) {
  const tone = getScoreTone(match);

  return (
    <ThemedView type={tone.background} style={styles.badge}>
      <ThemedText type="smallBold" themeColor={tone.color}>
        {match}% match
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
});
