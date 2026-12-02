import { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';

const STAGGER_MS = 60;
const MAX_STAGGERED_ITEMS = 6;

/** Entrada em cascata para itens de lista: cada item aparece um pouco depois do anterior. */
export function staggeredEntering(index: number) {
  return FadeInDown.delay(Math.min(index, MAX_STAGGERED_ITEMS) * STAGGER_MS)
    .springify()
    .damping(18);
}

/** Saída suave quando um item some da lista (ex.: ao trocar o filtro). */
export const listExiting = FadeOut.duration(150);

/** Reposiciona os itens restantes com mola quando a lista muda. */
export const listLayout = LinearTransition.springify().damping(20);
