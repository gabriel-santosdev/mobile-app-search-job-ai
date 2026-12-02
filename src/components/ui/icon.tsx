import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

export type IconName = SymbolViewProps['name'];

type IconProps = {
  /** SF Symbol no iOS e Material Symbol no Android/web: `{ ios: 'house', android: 'home', web: 'home' }`. */
  name: IconName;
  size?: number;
  color?: ColorValue;
};

export function Icon({ name, size = 20, color }: IconProps) {
  const theme = useTheme();
  return <SymbolView name={name} size={size} tintColor={color ?? theme.text} />;
}
