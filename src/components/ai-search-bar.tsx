import { StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type AiSearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  placeholder?: string;
};

export function AiSearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Descreva a vaga que você procura…',
}: AiSearchBarProps) {
  const theme = useTheme();
  const canSubmit = value.trim().length > 0;

  return (
    <View
      style={[styles.container, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}>
      <Icon
        name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
        size={18}
        color={theme.primary}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        returnKeyType="search"
        accessibilityLabel="Buscar vagas com IA"
        style={[styles.input, { color: theme.text }]}
      />
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel="Buscar"
        scaleTo={0.88}
        onPress={onSubmit}
        disabled={!canSubmit}
        style={[styles.submit, { backgroundColor: theme.primary, opacity: canSubmit ? 1 : 0.4 }]}>
        <Icon
          name={{ ios: 'arrow.up', android: 'arrow_upward', web: 'arrow_upward' }}
          size={16}
          color={theme.onPrimary}
        />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 18,
    paddingLeft: Spacing.three,
    paddingRight: Spacing.two,
    minHeight: 56,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.two,
  },
  submit: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
