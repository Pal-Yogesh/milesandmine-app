import { usePreventRemove } from 'expo-router';
import { useState } from 'react';

import { AppText } from '@/components/ui/app-text';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { useCareNotes } from '@/features/care-note/care-note-api';
import { PreviewStep } from '@/features/care-note/preview-step';
import { SharedNote } from '@/features/care-note/shared-note';
import { WriteStep } from '@/features/care-note/write-step';
import { usePartner } from '@/features/pairing/use-pairing';

type Step = 'write' | 'preview';

/** A small request to the partner that disappears by itself. */
export function CareNoteScreen() {
  const partner = usePartner();
  const notes = useCareNotes(partner !== null);
  const [step, setStep] = useState<Step>('write');
  const [text, setText] = useState('');
  const [isReplacing, setIsReplacing] = useState(false);
  const mine = notes.data?.mine;
  const isWriting = !mine || isReplacing;

  // Going back returns to the words before it leaves the screen.
  usePreventRemove(isWriting && step === 'preview', () => setStep('write'));

  if (!partner || !notes.data) {
    return (
      <Screen hasHeader>
        {partner ? (
          <QueryStatus query={notes} />
        ) : (
          <AppText color="textMuted">Connect with your partner first to share a care note.</AppText>
        )}
      </Screen>
    );
  }

  const { partnerName } = partner;

  return (
    // A new screen per step, so each one starts at the top.
    <Screen key={isWriting ? step : 'shared'} hasHeader>
      {!isWriting ? (
        <SharedNote note={mine} partnerName={partnerName} onReplace={() => setIsReplacing(true)} />
      ) : step === 'write' ? (
        <WriteStep text={text} onChange={setText} onNext={() => setStep('preview')} />
      ) : (
        <PreviewStep
          text={text}
          partnerName={partnerName}
          onShared={() => {
            setIsReplacing(false);
            setStep('write');
            setText('');
          }}
        />
      )}
    </Screen>
  );
}
