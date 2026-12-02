import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { MatchBadge } from '@/components/match-badge';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { LEVEL_LABEL, WORK_MODE_LABEL } from '@/constants/jobs';
import { Spacing } from '@/constants/theme';
import { jobKeys } from '@/hooks/use-jobs';
import { useTheme } from '@/hooks/use-theme';
import type { Job } from '@/types/job';
import { formatSalary } from '@/utils/format';

export function JobCard({ job }: { job: Job }) {
  const theme = useTheme();
  const queryClient = useQueryClient();

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${job.title} na ${job.company}, ${job.match}% de compatibilidade`}
      scaleTo={0.98}
      // Ao encostar o dedo, preenche o cache dos detalhes com os dados que o card já tem:
      // a tela da vaga abre instantânea, sem estado de carregamento.
      onPressIn={() =>
        queryClient.prefetchQuery({ queryKey: jobKeys.detail(job.id), queryFn: () => job })
      }
      onPress={() => router.push({ pathname: '/job/[id]', params: { id: job.id } })}>
      <Card>
        <View style={styles.top}>
          <ThemedView type="primaryMuted" style={styles.logo}>
            <ThemedText type="smallBold" themeColor="primary">
              {job.company.charAt(0)}
            </ThemedText>
          </ThemedView>
          <View style={styles.titleBlock}>
            <ThemedText type="smallBold" numberOfLines={2} style={styles.title}>
              {job.title}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {job.company}
            </ThemedText>
          </View>
          <Icon
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={16}
            color={theme.textSecondary}
          />
        </View>

        <View style={styles.meta}>
          <Icon
            name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
            size={14}
            color={theme.textSecondary}
          />
          <ThemedText type="small" themeColor="textSecondary">
            {job.location} · {WORK_MODE_LABEL[job.workMode]} · {LEVEL_LABEL[job.level]}
          </ThemedText>
        </View>

        {job.salary && (
          <ThemedText type="small" style={styles.salary}>
            {formatSalary(job.salary)}
          </ThemedText>
        )}

        <View style={styles.footer}>
          <MatchBadge match={job.match} />
          <ThemedText type="small" themeColor="textSecondary">
            {job.postedAt}
          </ThemedText>
        </View>
      </Card>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  salary: {
    fontWeight: 600,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
});
