import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Picture } from '@/components/ui/picture';
import { Radius, Spacing } from '@/constants/theme';
import { getQuestionStatus, useDailyQuestion } from '@/features/question/question-api';

export function QuestionCard() {
  const router = useRouter();
  const { data } = useDailyQuestion();
  const hasSomethingToDo = !data?.myAnswer || data.partnerAnswer !== null;

  return (
    <Card style={styles.card}>
      <View style={styles.top}>
        <Picture name="talk" size={72} />
        <View style={styles.copy}>
          <AppText variant="caption" color="textMuted">
            Today’s question
          </AppText>
          <AppText variant="label">
            {data?.question ?? 'Answer on your own, then open both together'}
          </AppText>
        </View>
      </View>
      <Button
        label={getQuestionStatus(data)}
        variant={hasSomethingToDo ? 'primary' : 'outline'}
        onPress={() => router.push('/question')}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.md, borderRadius: Radius.lg },
  top: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  copy: { flex: 1, gap: Spacing.xs },
});
