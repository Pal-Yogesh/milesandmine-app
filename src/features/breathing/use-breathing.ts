import { useEffect, useReducer } from 'react';
import { AppState } from 'react-native';

import type { Phase } from '@/features/breathing/rhythms';

type Session = {
  status: 'idle' | 'running' | 'paused' | 'done';
  phases: readonly Phase[];
  phaseIndex: number;
  /** Seconds left in the current phase. */
  secondsLeft: number;
  /** Finished breaths. */
  breath: number;
  breathCount: number;
};

type Action =
  | { type: 'start'; phases: readonly Phase[]; breathCount: number }
  | { type: 'tick' | 'pause' | 'resume' | 'reset' };

const IDLE: Session = {
  status: 'idle',
  phases: [],
  phaseIndex: 0,
  secondsLeft: 0,
  breath: 0,
  breathCount: 0,
};

function reduce(session: Session, action: Action): Session {
  switch (action.type) {
    case 'start':
      return {
        status: 'running',
        phases: action.phases,
        phaseIndex: 0,
        secondsLeft: action.phases[0]?.seconds ?? 0,
        breath: 0,
        breathCount: action.breathCount,
      };
    case 'pause':
      return session.status === 'running' ? { ...session, status: 'paused' } : session;
    case 'resume':
      return session.status === 'paused' ? { ...session, status: 'running' } : session;
    case 'reset':
      return IDLE;
    case 'tick':
      return session.status === 'running' ? nextSecond(session) : session;
  }
}

function nextSecond(session: Session): Session {
  const { phases, phaseIndex, secondsLeft, breath, breathCount } = session;
  if (secondsLeft > 1) return { ...session, secondsLeft: secondsLeft - 1 };

  const following = phases[phaseIndex + 1];
  if (following) {
    return { ...session, phaseIndex: phaseIndex + 1, secondsLeft: following.seconds };
  }
  if (breath + 1 >= breathCount) return { ...session, status: 'done', breath: breathCount };
  return {
    ...session,
    phaseIndex: 0,
    secondsLeft: phases[0]?.seconds ?? 0,
    breath: breath + 1,
  };
}

/** Counts through the breaths. It pauses by itself when the phone locks or the app is left. */
export function useBreathing() {
  const [session, dispatch] = useReducer(reduce, IDLE);
  const isRunning = session.status === 'running';

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => dispatch({ type: 'tick' }), 1000);
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') dispatch({ type: 'pause' });
    });
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [isRunning]);

  return {
    ...session,
    phase: session.phases[session.phaseIndex] ?? null,
    start: (phases: readonly Phase[], breathCount: number) =>
      dispatch({ type: 'start', phases, breathCount }),
    pause: () => dispatch({ type: 'pause' }),
    resume: () => dispatch({ type: 'resume' }),
    reset: () => dispatch({ type: 'reset' }),
  };
}
