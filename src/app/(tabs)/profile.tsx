import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Icon, type IconName } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// Valores de exemplo até existir cadastro de usuário.
const PREFERENCES = [
  { label: 'Cargo desejado', value: 'Desenvolvedor React Native' },
  { label: 'Modalidade', value: 'Remoto ou híbrido' },
  { label: 'Pretensão salarial', value: 'A partir de R$ 9.000' },
  { label: 'Localização', value: 'São Paulo, SP' },
];

const SETTINGS: { icon: IconName; label: string }[] = [
  { icon: { ios: 'bell', android: 'notifications', web: 'notifications' }, label: 'Alertas de vagas' },
  { icon: { ios: 'lock', android: 'lock', web: 'lock' }, label: 'Privacidade e dados' },
  { icon: { ios: 'info.circle', android: 'info', web: 'info' }, label: 'Sobre o JOBai' },
];

const comingSoon = () => Alert.alert('Em breve', 'Essa opção ainda está em desenvolvimento.');

export default function ProfileScreen() {
  const theme = useTheme();

  return (
    <Screen title="Perfil">
      <Card style={styles.userCard}>
        <ThemedView type="primaryMuted" style={styles.avatar}>
          <Icon
            name={{ ios: 'person.fill', android: 'person', web: 'person' }}
            size={32}
            color={theme.primary}
          />
        </ThemedView>
        <View style={styles.userText}>
          <ThemedText type="smallBold" style={styles.userName}>
            Seu nome
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Complete seu perfil para recomendações melhores
          </ThemedText>
        </View>
      </Card>

      <View style={styles.section}>
        <SectionHeader title="Preferências de vaga" actionLabel="Editar" onActionPress={comingSoon} />
        <Card style={styles.list}>
          {PREFERENCES.map((item) => (
            <View key={item.label} style={styles.preference}>
              <ThemedText type="small" themeColor="textSecondary">
                {item.label}
              </ThemedText>
              <ThemedText type="smallBold">{item.value}</ThemedText>
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Configurações" />
        <Card style={styles.list}>
          {SETTINGS.map((item) => (
            <Pressable
              key={item.label}
              accessibilityRole="button"
              onPress={comingSoon}
              style={({ pressed }) => [styles.settingRow, { opacity: pressed ? 0.7 : 1 }]}>
              <Icon name={item.icon} size={20} color={theme.textSecondary} />
              <ThemedText style={styles.settingLabel}>{item.label}</ThemedText>
              <Icon
                name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                size={14}
                color={theme.textSecondary}
              />
            </Pressable>
          ))}
        </Card>
      </View>

      <Button title="Sair" variant="ghost" onPress={() => router.replace('/')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userText: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
  },
  section: {
    gap: Spacing.two,
  },
  list: {
    gap: Spacing.three,
  },
  preference: {
    gap: Spacing.half,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    minHeight: 32,
  },
  settingLabel: {
    flex: 1,
  },
});
