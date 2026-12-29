import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { formatInviteCode, isCompleteCode } from '@/features/pairing/invite-code';
import { joinInvite, previewInvite } from '@/features/pairing/pairing-api';
import { usePairingAction } from '@/features/pairing/use-pairing';

/** Enter a code, check whose it is, then ask to join. */
export function JoinScreen() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const preview = useMutation({ mutationFn: previewInvite });
  const join = usePairingAction(joinInvite);

  if (preview.data) {
    const { inviterName } = preview.data;

    return (
      <Screen hasHeader>
        <Intro title={`${inviterName} invited you`}>
          Is this your partner? They will see your name and confirm before your shared space opens.
        </Intro>
        <ErrorText error={join.error} />
        <Button
          label={`Yes, join ${inviterName}`}
          onPress={() => join.mutate(code, { onSuccess: () => router.back() })}
          loading={join.isPending}
        />
        <Button
          label="No, use another code"
          variant="outline"
          disabled={join.isPending}
          onPress={() => {
            join.reset();
            preview.reset();
            setCode('');
          }}
        />
      </Screen>
    );
  }

  const canSubmit = isCompleteCode(code) && !preview.isPending;

  return (
    <Screen hasHeader>
      <Intro title="Enter your partner’s code">
        It has 8 letters and numbers. Capitals do not matter.
      </Intro>
      <TextField
        label="Code"
        placeholder="ABCD-2345"
        value={code}
        onChangeText={(text) => {
          setCode(formatInviteCode(text));
          preview.reset();
        }}
        autoCapitalize="characters"
        autoCorrect={false}
        autoComplete="off"
        returnKeyType="go"
        onSubmitEditing={() => {
          if (canSubmit) preview.mutate(code);
        }}
      />
      <ErrorText error={preview.error} />
      <Button
        label="Continue"
        disabled={!isCompleteCode(code)}
        loading={preview.isPending}
        onPress={() => preview.mutate(code)}
      />
    </Screen>
  );
}
