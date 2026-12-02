import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AiSearchBar } from '@/components/ai-search-bar';
import { JobCard } from '@/components/job-card';
import { ScoreRing } from '@/components/score-ring';
import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { StateView } from '@/components/ui/state-view';
import { SEARCH_SUGGESTIONS } from '@/constants/jobs';
import { Spacing } from '@/constants/theme';
import { useResume } from '@/context/resume-context';
import { useRecommendedJobs } from '@/hooks/use-jobs';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { analysis } = useResume();
  const [query, setQuery] = useState('');
  const recommended = useRecommendedJobs();

  const search = (text: string) => {
    const q = text.trim();
    if (!q) return;
    router.push({ pathname: '/jobs', params: { q } });
  };

  return (
    <Screen>
      <View style={styles.greeting}>
        <ThemedText themeColor="textSecondary">Olá! 👋</ThemedText>
        <ThemedText type="subtitle">Qual vaga você procura hoje?</ThemedText>
      </View>

      <View style={styles.searchBlock}>
        <AiSearchBar value={query} onChangeText={setQuery} onSubmit={() => search(query)} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.suggestions}>
          {SEARCH_SUGGESTIONS.map((suggestion) => (
            <Chip key={suggestion} label={suggestion} onPress={() => search(suggestion)} />
          ))}
        </ScrollView>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/resume')}
        style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
        <Card style={styles.atsCard}>
          {analysis ? (
            <ScoreRing score={analysis.score} size={72} />
          ) : (
            <View style={[styles.atsIcon, { backgroundColor: theme.primaryMuted }]}>
              <Icon
                name={{ ios: 'doc.badge.arrow.up', android: 'upload_file', web: 'upload_file' }}
                size={28}
                color={theme.primary}
              />
            </View>
          )}
          <View style={styles.atsText}>
            <ThemedText type="smallBold" style={styles.atsTitle}>
              {analysis ? 'Sua nota ATS' : 'Descubra sua nota ATS'}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {analysis
                ? 'Veja as sugestões da IA para melhorar seu currículo.'
                : 'Envie seu CV e veja como os sistemas de recrutamento o avaliam.'}
            </ThemedText>
            <ThemedText type="smallBold" themeColor="primary">
              {analysis ? 'Ver análise' : 'Enviar currículo'}
            </ThemedText>
          </View>
        </Card>
      </Pressable>

      <View style={styles.section}>
        <SectionHeader
          title="Recomendadas para você"
          actionLabel="Ver todas"
          onActionPress={() => router.push('/jobs')}
        />
        {recommended.isPending ? (
          <StateView loading title="Procurando vagas para você…" />
        ) : recommended.isError ? (
          <StateView
            title="Não foi possível carregar as recomendações"
            actionLabel="Tentar novamente"
            onAction={() => recommended.refetch()}
          />
        ) : (
          recommended.data.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  greeting: {
    gap: Spacing.one,
  },
  searchBlock: {
    gap: Spacing.three,
  },
  suggestions: {
    gap: Spacing.two,
  },
  atsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  atsIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  atsText: {
    flex: 1,
    gap: Spacing.half,
  },
  atsTitle: {
    fontSize: 16,
  },
  section: {
    gap: Spacing.three,
  },
});
