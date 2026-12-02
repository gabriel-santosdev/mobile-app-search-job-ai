import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Web não tem motor de vibração: as chamadas viram no-op.
const enabled = Platform.OS !== 'web';

function run(feedback: () => Promise<void>) {
  if (!enabled) return;
  // Falha de haptics nunca deve quebrar a interação.
  feedback().catch(() => {});
}

/** Feedback tátil padronizado do app. */
export const haptics = {
  /** Toque em botões e cards. */
  light: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  /** Troca de seleção (chips, filtros). */
  selection: () => run(() => Haptics.selectionAsync()),
  /** Ação concluída com sucesso. */
  success: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
};

export type HapticKind = keyof typeof haptics;
