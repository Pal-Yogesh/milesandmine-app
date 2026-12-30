import { useMutation } from '@tanstack/react-query';
import { ActivityIndicator, Image, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { ErrorText } from '@/components/ui/error-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { GoogleColors, Radius, Spacing } from '@/constants/theme';
import { signInWithGoogle } from '@/lib/auth';

const LABEL = 'Continue with Google';

/** Google uses one flow for new and returning people, so both auth screens share this. */
export function GoogleButton({ disabled = false }: { disabled?: boolean }) {
  const google = useMutation({ mutationFn: signInWithGoogle });
  const isDisabled = disabled || google.isPending;

  return (
    <>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={LABEL}
        accessibilityState={{ disabled: isDisabled, busy: google.isPending }}
        disabled={isDisabled}
        onPress={() => google.mutate()}
        style={styles.button}>
        {google.isPending ? (
          <ActivityIndicator color={GoogleColors.text} />
        ) : (
          <>
            <Image
              accessible={false}
              source={require('@/assets/images/welcome/google.png')}
              style={styles.logo}
            />
            <AppText variant="label" style={styles.label}>
              {LABEL}
            </AppText>
          </>
        )}
      </PressableScale>
      <ErrorText error={google.error} />
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm + Spacing.xs,
    minHeight: 54,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: GoogleColors.border,
    backgroundColor: GoogleColors.background,
  },
  logo: { width: 20, height: 20 },
  label: { color: GoogleColors.text },
});
