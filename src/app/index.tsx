import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const FEATURES: { icon: IconName; title: string; description: string }[] = [
  {
    icon: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
    title: 'Busca com IA',
    description: 'Diga o que procura com suas palavras e receba vagas que combinam com você.',
  },
  {
    icon: { ios: 'doc.text.magnifyingglass', android: 'description', web: 'description' },
    title: 'Análise ATS do seu CV',
    description: 'Descubra como os robôs de recrutamento leem seu currículo e como melhorar.',
  },
  {
    icon: { ios: 'chart.bar.fill', android: 'bar_chart', web: 'bar_chart' },
    title: 'Compatibilidade por vaga',
    description: 'Veja quanto seu perfil combina com cada vaga antes de se candidatar.',
  },
];

export default function WelcomeScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.hero}>
          <ThemedView type="primaryMuted" style={styles.logo}>
            <Icon
              name={{ ios: 'briefcase.fill', android: 'work', web: 'work' }}
              size={36}
              color={theme.primary}
            />
          </ThemedView>
          <ThemedText type="title" style={styles.brand}>
            JOB<ThemedText type="title" themeColor="primary" style={styles.brand}>ai</ThemedText>
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.tagline}>
            Seu próximo emprego, encontrado com inteligência artificial.
          </ThemedText>
        </View>

        <View style={styles.features}>
          {FEATURES.map((feature) => (
            <View key={feature.title} style={styles.feature}>
              <ThemedView type="backgroundElement" style={styles.featureIcon}>
                <Icon name={feature.icon} size={20} color={theme.primary} />
              </ThemedView>
              <View style={styles.featureText}>
                <ThemedText type="smallBold">{feature.title}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {feature.description}
                </ThemedText>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <Button title="Começar" onPress={() => router.replace('/home')} />
          <Button
            title="Já tenho uma conta"
            variant="ghost"
            onPress={() => router.replace('/home')}
          />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.three,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontWeight: 800,
  },
  tagline: {
    textAlign: 'center',
    maxWidth: 300,
  },
  features: {
    gap: Spacing.three,
    paddingVertical: Spacing.four,
  },
  feature: {
    flexDirection: 'row',
    gap: Spacing.three,
    alignItems: 'center',
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    flex: 1,
  },
  actions: {
    gap: Spacing.one,
  },
});
