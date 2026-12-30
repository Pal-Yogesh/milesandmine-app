import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { LetterPaper } from '@/components/ui/letter-paper';
import { PaperInput } from '@/components/ui/paper-input';
import { Reveal } from '@/components/ui/reveal';
import { SentLetter } from '@/components/ui/sent-letter';
import { StepGuide } from '@/components/ui/step-guide';
import { MAX_MESSAGE_LENGTH } from '@/features/chat/chat-api';
import { useOutbox } from '@/features/chat/outbox-store';
import { usePartner } from '@/features/pairing/use-pairing';
import { useDraft } from '@/features/understand-me/draft-store';
import { toSentence } from '@/features/understand-me/sentence';
import { createEntry, entriesKey } from '@/features/writing/writing-api';

type ReviewStepProps = {
  /** Lets the screen close before the draft is cleared. */
  onFinish: (leave: () => void) => void;
};

/** The finished words, still open to change. Sending and keeping them are separate choices. */
export function ReviewStep({ onFinish }: ReviewStepProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const partner = usePartner();
  const send = useOutbox((state) => state.send);
  const { parts, editedText, setEditedText, clear } = useDraft();
  const [isSent, setIsSent] = useState(false);
  const text = editedText ?? toSentence(parts);
  const isEmpty = !text.trim();

  const save = useMutation({
    mutationFn: () => createEntry('journal', { text, prompt: 'Understand me' }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: entriesKey('journal') });
      onFinish(() =>
        router.replace({ pathname: '/writing/[kind]', params: { kind: 'journal' } }),
      );
    },
  });

  const openChat = useCallback(
    () => onFinish(() => router.dismissTo('/chat')),
    [onFinish, router],
  );

  if (isSent && partner) return <SentLetter partnerName={partner.partnerName} onDone={openChat} />;

  return (
    <>
      <StepGuide
        picture="letter"
        title="One last look"
        hint={
          partner
            ? `This is what ${partner.partnerName} will see if you send it.`
            : 'Change anything that does not sound like you.'
        }
      />
      <Reveal>
        <LetterPaper title="Tap the words to change them" isSealed>
          <PaperInput
            accessibilityLabel="Change the words"
            value={text}
            onChangeText={setEditedText}
            maxLength={MAX_MESSAGE_LENGTH}
            minHeight={150}
          />
        </LetterPaper>
      </Reveal>
      <ErrorText error={save.error} />
      {partner ? (
        <Button
          label={`Send to ${partner.partnerName}`}
          disabled={isEmpty || save.isPending}
          onPress={() => {
            send(partner.coupleId, { text: text.trim(), isNote: true });
            setIsSent(true);
            clear();
          }}
        />
      ) : null}
      <Button
        label="Keep it in my journal"
        variant={partner ? 'outline' : 'primary'}
        disabled={isEmpty}
        loading={save.isPending}
        onPress={() => save.mutate()}
      />
      <AppText variant="caption" color="textMuted">
        Nothing is sent until you choose to. If you are afraid of how they may react, keep it
        private and talk to someone you trust.
      </AppText>
      <Button label="Urgent help" variant="text" onPress={() => router.push('/help')} />
    </>
  );
}
