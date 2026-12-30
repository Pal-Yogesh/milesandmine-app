import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { TextField, type TextFieldProps } from '@/components/ui/text-field';

type PasswordFieldProps = Omit<
  TextFieldProps,
  'icon' | 'trailing' | 'secureTextEntry' | 'multiline' | 'tall'
>;

/** Hidden while typing, with a button to check what was typed. */
export function PasswordField(props: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <TextField
      {...props}
      icon="lock"
      secureTextEntry={!isVisible}
      autoCapitalize="none"
      autoCorrect={false}
      trailing={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isVisible ? 'Hide password' : 'Show password'}
          onPress={() => setIsVisible(!isVisible)}
          style={styles.toggle}>
          <Icon name={isVisible ? 'eyeOff' : 'eye'} size={22} color="textMuted" />
        </Pressable>
      }
    />
  );
}

const styles = StyleSheet.create({
  toggle: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
});
