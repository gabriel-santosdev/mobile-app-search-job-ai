import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type StateViewProps = {
  title: string;
  description?: string;
  loading?: boolean;
  actionLabel?: string;
  onAction?: () => void;
};

/** Mensagem centralizada para carregamento, erro ou lista vazia. */
export function StateView({ title, description, loading, actionLabel, onAction }: StateViewProps) {
  const theme = useTheme();

  return (
    <Card style={styles.card}>
      {loading && <ActivityIndicator color={theme.primary} size="large" />}
      <ThemedText type="smallBold" style={styles.center}>
        {title}
      </ThemedText>
      {description && (
        <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
          {description}
        </ThemedText>
      )}
      {actionLabel && onAction && (
        <View style={styles.action}>
          <Button title={actionLabel} variant="secondary" onPress={onAction} />
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: Spacing.five,
    gap: Spacing.two,
  },
  center: {
    textAlign: 'center',
  },
  action: {
    alignSelf: 'stretch',
    marginTop: Spacing.two,
  },
});
