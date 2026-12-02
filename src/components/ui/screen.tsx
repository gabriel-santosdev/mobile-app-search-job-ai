import { type ReactNode, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { haptics } from '@/lib/haptics';

type ScreenProps = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  /** Espaço extra no fim para a barra de abas. Desative em telas fora das abas. */
  withTabBar?: boolean;
  /** Respeita a área segura do topo. Desative quando a tela já tem header nativo. */
  withTopInset?: boolean;
  /** Ativa o "puxar para atualizar". O indicador some quando a promise termina. */
  onRefresh?: () => Promise<unknown>;
};

export function Screen({
  title,
  subtitle,
  children,
  withTabBar = true,
  withTopInset = true,
  onRefresh,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const refresh = async () => {
    if (!onRefresh) return;
    haptics.light();
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refresh}
              tintColor={theme.primary}
              colors={[theme.primary]}
              progressViewOffset={withTopInset ? insets.top : 0}
            />
          ) : undefined
        }
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: (withTopInset ? insets.top : 0) + Spacing.three,
            paddingBottom: insets.bottom + (withTabBar ? BottomTabInset : 0) + Spacing.four,
          },
        ]}>
        <View style={styles.inner}>
          {title && (
            <View style={styles.header}>
              <ThemedText type="subtitle">{title}</ThemedText>
              {subtitle && <ThemedText themeColor="textSecondary">{subtitle}</ThemedText>}
            </View>
          )}
          {children}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.one,
  },
});
