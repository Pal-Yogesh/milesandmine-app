import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Spacing } from '@/constants/theme';
import { useOutbox } from '@/features/chat/outbox-store';
import { STICKERS } from '@/features/chat/stickers';
import { usePartner } from '@/features/pairing/use-pairing';

/** What to do after the last breath. A partner hears nothing unless a hug is sent. */
export function SessionDone({ onAgain }: { onAgain: () => void }) {
  const router = useRouter();
  const partner = usePartner();
  const send = useOutbox((state) => state.send);
  const [isHugSent, setIsHugSent] = useState(false);

  return (
    <View style={styles.container}>
      <Button label="Done" onPress={() => router.back()} />
      {partner ? (
        <Button
          label={isHugSent ? 'Hug sent' : `Send ${partner.partnerName} a hug`}
          variant="outline"
          disabled={isHugSent}
          onPress={() => {
            send(partner.coupleId, { text: STICKERS.hug.text, sticker: 'hug' });
            setIsHugSent(true);
          }}
        />
      ) : null}
      <Button label="Once more" variant="text" onPress={onAgain} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: Spacing.md } });
