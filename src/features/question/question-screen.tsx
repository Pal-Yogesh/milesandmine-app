import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { Reveal } from '@/components/ui/reveal';
import { TextField } from '@/components/ui/text-field';
import {
  answerQuestion,
  questionKey,
  useDailyQuestion,
  type DailyQuestion,
} from '@/features/question/question-api';

export function QuestionScreen() {
  const question = useDailyQuestion();

  return (
    <Screen hasHeader>
      {question.data ? (
        // A new day is a new question, so its form must not keep yesterday's text.
        <Question key={question.data.date} data={question.data} />
      ) : (
        <QueryStatus query={question} />
      )}
    </Screen>
  );
}

function Question({ data }: { data: DailyQuestion }) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const { question, partnerName, myAnswer, partnerAnswer } = data;

  if (myAnswer && partnerAnswer) {
    return (
      <>
        <Intro title={question} />
        <Reveal index={1}>
          <AnswerCard name={partnerName} text={partnerAnswer.text} />
        </Reveal>
        <Reveal index={3}>
          <AnswerCard name="You" text={myAnswer.text} />
        </Reveal>
        <Button
          label={`Thank ${partnerName}`}
          variant="outline"
          onPress={() => router.push('/thank-you')}
        />
        <AppText color="textMuted">A new question comes tomorrow.</AppText>
      </>
    );
  }

  if (myAnswer && !isEditing) {
    return (
      <>
        <Intro title={question} />
        <AnswerCard name="You" text={myAnswer.text} />
        <AppText color="textMuted">
          Both answers open together once {partnerName} has responded. There is no rush.
        </AppText>
        <Button label="Change my answer" variant="outline" onPress={() => setIsEditing(true)} />
      </>
    );
  }

  return <AnswerForm data={data} onDone={() => setIsEditing(false)} />;
}

function AnswerForm({ data, onDone }: { data: DailyQuestion; onDone: () => void }) {
  const queryClient = useQueryClient();
  const [text, setText] = useState(data.myAnswer?.text ?? '');

  const answer = useMutation({
    mutationFn: answerQuestion,
    onSuccess: async (updated) => {
      // A poll that started earlier must not overwrite the newer answer.
      await queryClient.cancelQueries({ queryKey: questionKey });
      queryClient.setQueryData(questionKey, updated);
      onDone();
    },
    // The day may have changed, or the partner may have just answered.
    onError: () => queryClient.invalidateQueries({ queryKey: questionKey }),
  });

  return (
    <>
      <Intro title={data.question}>
        {data.partnerName} sees your answer only after responding too.
      </Intro>
      <TextField
        label="Your answer"
        value={text}
        onChangeText={setText}
        maxLength={1000}
        multiline
      />
      <ErrorText error={answer.error} />
      <Button
        label="Save my answer"
        disabled={!text.trim()}
        loading={answer.isPending}
        onPress={() => answer.mutate({ date: data.date, text })}
      />
      <Button
        label="Skip today"
        variant="text"
        disabled={answer.isPending}
        onPress={() => answer.mutate({ date: data.date, text: null })}
      />
    </>
  );
}

function AnswerCard({ name, text }: { name: string; text: string | null }) {
  return (
    <Card>
      <AppText variant="caption" color="accent">
        {name}
      </AppText>
      <AppText color={text === null ? 'textMuted' : 'text'}>{text ?? 'Skipped this one'}</AppText>
    </Card>
  );
}
