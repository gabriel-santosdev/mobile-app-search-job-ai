import { useLocalSearchParams } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { MatchBadge } from '@/components/match-badge';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { StateView } from '@/components/ui/state-view';
import { LEVEL_LABEL, WORK_MODE_LABEL } from '@/constants/jobs';
import { Spacing } from '@/constants/theme';
import { useJob } from '@/hooks/use-jobs';
import { useTheme } from '@/hooks/use-theme';
import { staggeredEntering } from '@/lib/animations';
import { formatSalary } from '@/utils/format';

export default function JobDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: job, isPending, isError, refetch } = useJob(id);

  if (isPending || isError || !job) {
    return (
      <Screen withTabBar={false} withTopInset={false}>
        {isPending ? (
          <StateView loading title="Carregando vaga…" />
        ) : isError ? (
          <StateView
            title="Não foi possível carregar a vaga"
            actionLabel="Tentar novamente"
            onAction={() => refetch()}
          />
        ) : (
          <StateView
            title="Vaga não encontrada"
            description="Ela pode ter sido encerrada pela empresa."
          />
        )}
      </Screen>
    );
  }

  return (
    <Screen withTabBar={false} withTopInset={false}>
      <Animated.View entering={staggeredEntering(0)} style={styles.header}>
        <ThemedView type="primaryMuted" style={styles.logo}>
          <ThemedText type="subtitle" themeColor="primary">
            {job.company.charAt(0)}
          </ThemedText>
        </ThemedView>
        <ThemedText type="subtitle" style={styles.title}>
          {job.title}
        </ThemedText>
        <ThemedText themeColor="textSecondary">{job.company}</ThemedText>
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
        {job.salary && <ThemedText type="smallBold">{formatSalary(job.salary)}</ThemedText>}
        <ThemedText type="small" themeColor="textSecondary">
          Publicada {job.postedAt}
        </ThemedText>
        <MatchBadge match={job.match} />
      </Animated.View>

      <Animated.View entering={staggeredEntering(1)} style={styles.section}>
        <SectionHeader title="Por que combina com você" />
        <Card style={styles.matchCard}>
          <ThemedText type="small" themeColor="textSecondary">
            Já estão no seu CV
          </ThemedText>
          <View style={styles.wrap}>
            {job.matchedKeywords.map((keyword) => (
              <Chip key={keyword} label={keyword} selected />
            ))}
          </View>
          {job.missingKeywords.length > 0 && (
            <>
              <ThemedText type="small" themeColor="textSecondary">
                Faltam no seu CV
              </ThemedText>
              <View style={styles.wrap}>
                {job.missingKeywords.map((keyword) => (
                  <Chip key={keyword} label={keyword} />
                ))}
              </View>
            </>
          )}
        </Card>
      </Animated.View>

      <Animated.View entering={staggeredEntering(2)} style={styles.section}>
        <SectionHeader title="Sobre a vaga" />
        <ThemedText themeColor="textSecondary">{job.description}</ThemedText>
      </Animated.View>

      <Animated.View entering={staggeredEntering(3)} style={styles.section}>
        <SectionHeader title="Requisitos" />
        {job.requirements.map((requirement) => (
          <View key={requirement} style={styles.requirement}>
            <Icon
              name={{ ios: 'checkmark', android: 'check', web: 'check' }}
              size={16}
              color={theme.primary}
            />
            <ThemedText style={styles.requirementText}>{requirement}</ThemedText>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={staggeredEntering(4)} style={styles.actions}>
        <Button
          title="Candidatar-se"
          onPress={() => Alert.alert('Em breve', 'A candidatura pelo app ainda está em desenvolvimento.')}
        />
        <Button
          title="Adaptar meu CV para esta vaga"
          variant="secondary"
          icon={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
          onPress={() => Alert.alert('Em breve', 'A IA vai sugerir ajustes no seu CV para esta vaga.')}
        />
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.two,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  section: {
    gap: Spacing.two,
  },
  matchCard: {
    gap: Spacing.two,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  requirement: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  requirementText: {
    flex: 1,
  },
  actions: {
    gap: Spacing.two,
  },
});
