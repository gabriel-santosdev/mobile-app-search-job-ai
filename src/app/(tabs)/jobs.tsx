import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AiSearchBar } from '@/components/ai-search-bar';
import { JobCard } from '@/components/job-card';
import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { JobListSkeleton } from '@/components/ui/skeleton';
import { StateView } from '@/components/ui/state-view';
import { LEVEL_LABEL, WORK_MODE_LABEL } from '@/constants/jobs';
import { Spacing } from '@/constants/theme';
import { useJobSearch } from '@/hooks/use-jobs';
import { useTheme } from '@/hooks/use-theme';
import { listExiting, listLayout, staggeredEntering } from '@/lib/animations';
import type { SearchFilters, WorkMode } from '@/types/job';
import { formatMoney } from '@/utils/format';

const WORK_MODES = Object.keys(WORK_MODE_LABEL) as WorkMode[];

/** Transforma os filtros entendidos pela IA em rótulos para exibir. */
function describeFilters(filters: SearchFilters) {
  const labels: string[] = [];
  if (filters.workMode) labels.push(WORK_MODE_LABEL[filters.workMode]);
  if (filters.level) labels.push(LEVEL_LABEL[filters.level]);
  if (filters.location) labels.push(filters.location);
  if (filters.minSalary) labels.push(`a partir de ${formatMoney(filters.minSalary)}`);
  return [...labels, ...filters.keywords.map((keyword) => `“${keyword}”`)];
}

export default function JobsScreen() {
  const theme = useTheme();
  const params = useLocalSearchParams<{ q?: string }>();
  const [input, setInput] = useState(params.q ?? '');
  const [query, setQuery] = useState(params.q ?? '');
  const [workMode, setWorkMode] = useState<WorkMode | null>(null);
  const [lastParamQuery, setLastParamQuery] = useState(params.q);

  // Atualiza a busca quando a tela Início envia uma nova pesquisa.
  if (params.q !== lastParamQuery) {
    setLastParamQuery(params.q);
    if (params.q !== undefined) {
      setInput(params.q);
      setQuery(params.q);
    }
  }

  const { data, isPending, isError, isFetching, refetch } = useJobSearch(query.trim(), workMode);
  const understood = data && query.trim() ? describeFilters(data.filters) : [];

  return (
    <Screen
      title="Vagas"
      subtitle="Ordenadas pela compatibilidade com seu perfil"
      onRefresh={() => refetch()}>
      <View style={styles.filters}>
        <AiSearchBar value={input} onChangeText={setInput} onSubmit={() => setQuery(input)} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}>
          <Chip label="Todas" selected={workMode === null} onPress={() => setWorkMode(null)} />
          {WORK_MODES.map((mode) => (
            <Chip
              key={mode}
              label={WORK_MODE_LABEL[mode]}
              selected={workMode === mode}
              onPress={() => setWorkMode(mode)}
            />
          ))}
        </ScrollView>
      </View>

      {understood.length > 0 && (
        <Animated.View entering={FadeIn.duration(250)} exiting={listExiting} layout={listLayout}>
          <Card style={styles.understood}>
            <View style={styles.understoodHeader}>
              <Icon
                name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
                size={16}
                color={theme.primary}
              />
              <ThemedText type="smallBold">A IA entendeu</ThemedText>
            </View>
            <ThemedText type="small" themeColor="textSecondary">
              {understood.join(' · ')}
            </ThemedText>
          </Card>
        </Animated.View>
      )}

      {isPending ? (
        <JobListSkeleton label="Buscando vagas…" />
      ) : isError ? (
        <StateView
          title="Não foi possível carregar as vagas"
          description="Verifique sua conexão e tente de novo."
          actionLabel="Tentar novamente"
          onAction={() => refetch()}
        />
      ) : (
        <>
          <View style={styles.countRow}>
            <ThemedText type="small" themeColor="textSecondary">
              {data.jobs.length} {data.jobs.length === 1 ? 'vaga encontrada' : 'vagas encontradas'}
            </ThemedText>
            {isFetching && <ActivityIndicator size="small" color={theme.primary} />}
          </View>

          <View style={styles.list}>
            {data.jobs.map((job, index) => (
              <Animated.View
                key={job.id}
                entering={staggeredEntering(index)}
                exiting={listExiting}
                layout={listLayout}>
                <JobCard job={job} />
              </Animated.View>
            ))}
            {data.jobs.length === 0 && (
              <StateView
                title="Nenhuma vaga encontrada"
                description="Tente descrever a vaga de outro jeito ou remova os filtros."
              />
            )}
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: {
    gap: Spacing.three,
  },
  chips: {
    gap: Spacing.two,
  },
  understood: {
    gap: Spacing.one,
  },
  understoodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  list: {
    gap: Spacing.three,
  },
});
