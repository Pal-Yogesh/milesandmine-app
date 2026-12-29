import type { Focus } from '@/features/focus/focus-options';

const PROMPTS: Record<Focus, readonly string[]> = {
  couple: [
    'What did you enjoy about today, on your own?',
    'What do you need this week that you have not said out loud?',
    'Which facts do you know, and which parts are guesses?',
    'What is something you do well as a partner?',
    'What would make tomorrow a little lighter?',
  ],
  breakup: [
    'What feels hardest today, and what feels a tiny bit easier?',
    'Which boundary would protect your peace this week?',
    'What did you put aside that you would like to pick up again?',
    'What do you want to remember, and what are you ready to put down?',
    'Who or what helped you get through this week?',
    'What does a kind evening for yourself look like?',
  ],
  'one-sided': [
    'What are you hoping for, and what do you actually know?',
    'What does this feeling tell you about what you want in life?',
    'What is in your control here, and what is not?',
    'What would you tell a friend who felt the way you do?',
    'What did you do this week that had nothing to do with them?',
    'How would accepting a “no” with care look for you?',
  ],
};

/** The same prompt all day, then the next one. */
export function getPromptOfTheDay(focus: Focus, now = new Date()): string {
  const dayNumber = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / (24 * 60 * 60 * 1000),
  );
  const prompts = PROMPTS[focus];
  return prompts[dayNumber % prompts.length];
}
