import { useKeepAwake } from 'expo-keep-awake';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { Screen } from '@/components/ui/screen';
import { Motion, Spacing } from '@/constants/theme';
import { BreathingScene } from '@/features/breathing/breathing-scene';
import { countBreaths, PHASE_LABELS, RHYTHMS, type RhythmId } from '@/features/breathing/rhythms';
import { SessionDone } from '@/features/breathing/session-done';
import { SessionSetup } from '@/features/breathing/session-setup';
import { StarrySky } from '@/components/ui/starry-sky';
import { useBreathing } from '@/features/breathing/use-breathing';
import { usePartner } from '@/features/pairing/use-pairing';

const MAX_SCENE_SIZE = 340;

export function BreathingScreen() {
  const window = useWindowDimensions();
  const partner = usePartner();
  const [rhythmId, setRhythmId] = useState<RhythmId>('calm');
  const [minutes, setMinutes] = useState(1);
  const breathing = useBreathing();
  const { status, phase, secondsLeft, breath, breathCount } = breathing;
  const isActive = status === 'running' || status === 'paused';

  const { phases } = RHYTHMS.find(({ id }) => id === rhythmId) ?? RHYTHMS[0];
  const plannedBreaths = countBreaths(phases, minutes);
  const start = () => breathing.start(phases, plannedBreaths);

  // More room for the scene once the choices are gone.
  const size = Math.min(
    window.width * 0.8,
    window.height * (isActive ? 0.42 : 0.32),
    MAX_SCENE_SIZE,
  );

  const copy = {
    idle: {
      title: partner ? 'Our quiet place' : 'Your quiet place',
      hint: partner
        ? `Breathe on your own, or side by side with ${partner.partnerName}.`
        : 'Nothing to do here but breathe.',
    },
    running: { title: phase ? PHASE_LABELS[phase.kind] : '', hint: '' },
    paused: { title: 'Paused', hint: 'Take your time.' },
    done: { title: 'Beautifully done', hint: 'Notice how you feel now. Any answer is fine.' },
  }[status];

  return (
    <View style={styles.fill}>
      <StarrySky />
      <Screen>
        {status === 'running' ? <KeepScreenOn /> : null}
        <View style={styles.stage}>
          <BreathingScene
            size={size}
            isPair={partner !== null}
            // The last breath out ends with the faces together.
            phase={status === 'done' ? 'hold' : isActive ? (phase?.kind ?? null) : null}
            isPaused={status === 'paused'}
            secondsLeft={secondsLeft}
            breath={breath}
            breathCount={status === 'idle' ? plannedBreaths : breathCount}
          />
          <Animated.View
            key={copy.title}
            entering={FadeIn.duration(Motion.enter)}
            accessibilityLiveRegion="polite"
            style={styles.copy}>
            <AppText variant="display" accessibilityRole="header" style={styles.centered}>
              {copy.title}
            </AppText>
            {copy.hint ? (
              <AppText color="textMuted" style={styles.centered}>
                {copy.hint}
              </AppText>
            ) : null}
          </Animated.View>
          {status === 'running' ? (
            // Reading every second aloud would disturb the breathing.
            <AppText
              variant="code"
              color="accent"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants">
              {secondsLeft}
            </AppText>
          ) : null}
        </View>
        {status === 'idle' ? (
          <Reveal>
            <SessionSetup
              rhythmId={rhythmId}
              onChangeRhythm={setRhythmId}
              minutes={minutes}
              onChangeMinutes={setMinutes}
              onStart={start}
            />
          </Reveal>
        ) : null}
        {isActive ? (
          <View style={styles.controls}>
            <Button
              label={status === 'paused' ? 'Go on' : 'Pause'}
              variant={status === 'paused' ? 'primary' : 'outline'}
              onPress={status === 'paused' ? breathing.resume : breathing.pause}
            />
            <Button label="Stop here" variant="text" onPress={breathing.reset} />
          </View>
        ) : null}
        {status === 'done' ? (
          <Reveal>
            <SessionDone onAgain={start} />
          </Reveal>
        ) : null}
        {status === 'idle' ? (
          <AppText variant="caption" color="textMuted" style={styles.centered}>
            Stop at any time if it does not feel good.
          </AppText>
        ) : null}
      </Screen>
    </View>
  );
}

/** The phone must not lock in the middle of a breath. */
function KeepScreenOn() {
  useKeepAwake();
  return null;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  // Starts below the back button.
  stage: { flexGrow: 1, paddingTop: Spacing.lg, alignItems: 'center', justifyContent: 'center', gap: Spacing.sm },
  copy: { alignItems: 'center', gap: Spacing.xs },
  centered: { textAlign: 'center' },
  controls: { gap: Spacing.sm },
});
