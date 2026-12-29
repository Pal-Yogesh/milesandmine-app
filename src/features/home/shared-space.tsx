import { useRouter } from 'expo-router';

import { AppText } from '@/components/ui/app-text';
import { NavRow } from '@/components/ui/nav-row';
import { formatCountdown, sortByNext } from '@/features/dates/countdown';
import { useDates, type ImportantDate } from '@/features/dates/dates-api';
import { useDailyQuestion, type DailyQuestion } from '@/features/question/question-api';

/** The couple's part of the home screen. Each row still opens when its preview cannot load. */
export function SharedSpace({ partnerName }: { partnerName: string }) {
  const router = useRouter();
  const question = useDailyQuestion();
  const dates = useDates();

  return (
    <>
      <AppText variant="label" color="accent">
        You and {partnerName}
      </AppText>
      <NavRow
        label={getQuestionLabel(question.data)}
        value={question.data?.question ?? 'Answer on your own, then open both together'}
        onPress={() => router.push('/question')}
      />
      <NavRow
        label="Our dates"
        value={getNextDateText(dates.data)}
        onPress={() => router.push('/dates')}
      />
    </>
  );
}

function getQuestionLabel(data: DailyQuestion | undefined): string {
  if (data?.partnerAnswer) return 'Both answers are open';
  return data?.myAnswer ? 'Your answer is saved' : 'Today’s question';
}

function getNextDateText(dates: ImportantDate[] | undefined): string {
  const next = dates && sortByNext(dates)[0];
  if (!next || next.days < 0) return 'Birthdays, anniversaries and plans';
  return `${next.title}: ${formatCountdown(next.days).toLowerCase()}`;
}
