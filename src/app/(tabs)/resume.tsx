import * as DocumentPicker from 'expo-document-picker';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';

import { ScoreRing } from '@/components/score-ring';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { Icon, type IconName } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { StateView } from '@/components/ui/state-view';
import { Spacing, type ThemeColor } from '@/constants/theme';
import { useResume } from '@/context/resume-context';
import { useTheme } from '@/hooks/use-theme';
import type { AtsCheckStatus } from '@/types/job';
import { formatFileSize } from '@/utils/format';
import { getScoreTone } from '@/utils/score';

const ACCEPTED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const CHECK_STATUS: Record<AtsCheckStatus, { icon: IconName; color: ThemeColor }> = {
  good: {
    icon: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
    color: 'success',
  },
  warning: {
    icon: { ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' },
    color: 'warning',
  },
  bad: {
    icon: { ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' },
    color: 'danger',
  },
};

export default function ResumeScreen() {
  const theme = useTheme();
  const { file, analysis, status, analyze, clear } = useResume();

  const pickResume = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ACCEPTED_TYPES,
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;

      const asset = result.assets[0];
      await analyze({
        name: asset.name,
        uri: asset.uri,
        size: asset.size,
        mimeType: asset.mimeType,
      });
    } catch {
      Alert.alert('Não foi possível abrir o arquivo', 'Tente novamente com um PDF ou DOCX.');
    }
  };

  return (
    <Screen title="Meu CV" subtitle="Análise ATS com inteligência artificial">
      {status === 'idle' && (
        <Card style={styles.upload}>
          <ThemedView type="primaryMuted" style={styles.uploadIcon}>
            <Icon
              name={{ ios: 'doc.badge.arrow.up', android: 'upload_file', web: 'upload_file' }}
              size={32}
              color={theme.primary}
            />
          </ThemedView>
          <ThemedText type="smallBold" style={styles.uploadTitle}>
            Envie seu currículo
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
            A IA verifica se seu CV passa pelos filtros automáticos (ATS) das empresas e sugere
            melhorias. Formatos aceitos: PDF ou DOCX.
          </ThemedText>
          <View style={styles.fullWidth}>
            <Button
              title="Escolher arquivo"
              icon={{ ios: 'paperclip', android: 'attach_file', web: 'attach_file' }}
              onPress={pickResume}
            />
          </View>
        </Card>
      )}

      {file && (
        <Card style={styles.fileRow}>
          <Icon
            name={{ ios: 'doc.fill', android: 'article', web: 'article' }}
            size={24}
            color={theme.primary}
          />
          <View style={styles.fileText}>
            <ThemedText type="smallBold" numberOfLines={1}>
              {file.name}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {formatFileSize(file.size)}
            </ThemedText>
          </View>
        </Card>
      )}

      {status === 'analyzing' && (
        <Card style={styles.loading}>
          <ActivityIndicator color={theme.primary} size="large" />
          <ThemedText type="smallBold">Analisando seu currículo…</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
            Estamos verificando formatação, seções e palavras-chave.
          </ThemedText>
        </Card>
      )}

      {status === 'error' && (
        <StateView
          title="Não foi possível analisar o currículo"
          description="Tente novamente em alguns instantes."
          actionLabel="Tentar novamente"
          onAction={() => file && analyze(file)}
        />
      )}

      {status === 'done' && analysis && (
        <>
          <Card style={styles.scoreCard}>
            <ScoreRing score={analysis.score} />
            <View style={styles.scoreText}>
              <ThemedText
                type="smallBold"
                themeColor={getScoreTone(analysis.score).color}
                style={styles.scoreLabel}>
                {getScoreTone(analysis.score).label}
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {analysis.summary}
              </ThemedText>
            </View>
          </Card>

          <View style={styles.section}>
            <SectionHeader title="Verificações" />
            <Card style={styles.checks}>
              {analysis.checks.map((check) => {
                const statusStyle = CHECK_STATUS[check.status];
                return (
                  <View key={check.id} style={styles.check}>
                    <Icon name={statusStyle.icon} size={20} color={theme[statusStyle.color]} />
                    <View style={styles.checkText}>
                      <ThemedText type="smallBold">{check.title}</ThemedText>
                      <ThemedText type="small" themeColor="textSecondary">
                        {check.detail}
                      </ThemedText>
                    </View>
                  </View>
                );
              })}
            </Card>
          </View>

          <View style={styles.section}>
            <SectionHeader title="Palavras-chave" />
            <ThemedText type="small" themeColor="textSecondary">
              Encontradas no seu CV
            </ThemedText>
            <View style={styles.wrap}>
              {analysis.keywords.found.map((keyword) => (
                <Chip key={keyword} label={keyword} selected />
              ))}
            </View>
            <ThemedText type="small" themeColor="textSecondary">
              Pedidas nas vagas, mas ausentes no CV
            </ThemedText>
            <View style={styles.wrap}>
              {analysis.keywords.missing.map((keyword) => (
                <Chip key={keyword} label={keyword} />
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <SectionHeader title="Sugestões da IA" />
            <Card style={styles.checks}>
              {analysis.suggestions.map((suggestion, index) => (
                <View key={suggestion} style={styles.check}>
                  <ThemedView type="primaryMuted" style={styles.bullet}>
                    <ThemedText type="smallBold" themeColor="primary">
                      {index + 1}
                    </ThemedText>
                  </ThemedView>
                  <ThemedText type="small" style={styles.checkText}>
                    {suggestion}
                  </ThemedText>
                </View>
              ))}
            </Card>
          </View>

          <Button title="Analisar outro currículo" variant="secondary" onPress={clear} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  upload: {
    alignItems: 'center',
    paddingVertical: Spacing.four,
    gap: Spacing.three,
  },
  uploadIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadTitle: {
    fontSize: 18,
  },
  center: {
    textAlign: 'center',
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  fileText: {
    flex: 1,
  },
  loading: {
    alignItems: 'center',
    paddingVertical: Spacing.five,
    gap: Spacing.two,
  },
  scoreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  scoreText: {
    flex: 1,
    gap: Spacing.one,
  },
  scoreLabel: {
    fontSize: 18,
  },
  section: {
    gap: Spacing.two,
  },
  checks: {
    gap: Spacing.three,
  },
  check: {
    flexDirection: 'row',
    gap: Spacing.three,
    alignItems: 'flex-start',
  },
  checkText: {
    flex: 1,
  },
  bullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
});
