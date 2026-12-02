import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AiSearchBar } from '@/components/ai-search-bar';
import { JobCard } from '@/components/job-card';
import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { MOCK_JOBS, WORK_MODE_LABEL } from '@/data/jobs';
import type { Job, WorkMode } from '@/types/job';

const WORK_MODES = Object.keys(WORK_MODE_LABEL) as WorkMode[];

// Busca simples por palavras enquanto a busca semântica com IA não está ligada a uma API.
function matchesQuery(job: Job, query: string) {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 2);
  if (words.length === 0) return true;

  const haystack = [job.title, job.company, job.location, ...job.tags].join(' ').toLowerCase();
  return words.some((word) => haystack.includes(word));
}

export default function JobsScreen() {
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

  const jobs = useMemo(
    () =>
      MOCK_JOBS.filter((job) => matchesQuery(job, query))
        .filter((job) => !workMode || job.workMode === workMode)
        .sort((a, b) => b.match - a.match),
    [query, workMode],
  );

  return (
    <Screen title="Vagas" subtitle="Ordenadas pela compatibilidade com seu perfil">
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

      <ThemedText type="small" themeColor="textSecondary">
        {jobs.length} {jobs.length === 1 ? 'vaga encontrada' : 'vagas encontradas'}
        {query.trim() ? ` para “${query.trim()}”` : ''}
      </ThemedText>

      <View style={styles.list}>
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
        {jobs.length === 0 && (
          <Card style={styles.empty}>
            <ThemedText type="smallBold">Nenhuma vaga encontrada</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Tente descrever a vaga de outro jeito ou remova os filtros.
            </ThemedText>
          </Card>
        )}
      </View>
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
  list: {
    gap: Spacing.three,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: Spacing.four,
  },
});
