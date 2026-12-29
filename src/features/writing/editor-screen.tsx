import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, usePreventRemove, useRouter } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import {
  createEntry,
  deleteEntry,
  entriesKey,
  updateEntry,
  useEntry,
  type Entry,
} from '@/features/writing/writing-api';
import { toWritingKind, WRITING_KINDS, type WritingKind } from '@/features/writing/writing-kinds';
import { confirm } from '@/lib/confirm';

/** Opens a saved page, or an empty one when the ID is "new". */
export function EditorScreen() {
  const params = useLocalSearchParams<{ kind: string; id: string; prompt?: string }>();
  const kind = toWritingKind(params.kind);

  if (params.id === 'new') return <Editor kind={kind} entry={null} prompt={params.prompt ?? ''} />;
  return <SavedEntry kind={kind} id={params.id} />;
}

function SavedEntry({ kind, id }: { kind: WritingKind; id: string }) {
  const entry = useEntry(kind, id);

  if (entry.data) return <Editor kind={kind} entry={entry.data} prompt={entry.data.prompt} />;
  return (
    <Screen hasHeader>
      <QueryStatus query={entry} />
    </Screen>
  );
}

type EditorProps = { kind: WritingKind; entry: Entry | null; prompt: string };

function Editor({ kind, entry, prompt }: EditorProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const copy = WRITING_KINDS[kind];
  const [text, setText] = useState(entry?.text ?? '');

  const [isLeaving, setIsLeaving] = useState(false);

  const hasChanges = text.trim() !== (entry?.text ?? '');
  const allowLeaving = usePreventRemove(hasChanges && !isLeaving, ({ repeat }) =>
    confirm({
      title: 'Leave without saving?',
      message: 'Your changes will be lost.',
      confirmLabel: 'Leave',
      onConfirm: () => {
        setIsLeaving(true);
        repeat();
      },
    }),
  );

  function finish() {
    void queryClient.invalidateQueries({ queryKey: entriesKey(kind) });
    setIsLeaving(true);
    allowLeaving();
    router.back();
  }

  const save = useMutation({
    mutationFn: () =>
      entry ? updateEntry(kind, entry.id, text) : createEntry(kind, { text, prompt }),
    onSuccess: finish,
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteEntry(kind, id),
    onSuccess: finish,
  });

  return (
    <Screen hasHeader>
      <Intro title={copy.editorTitle}>{prompt || copy.editorIntro}</Intro>
      <TextField
        label="Your words"
        placeholder={copy.placeholder}
        value={text}
        onChangeText={setText}
        maxLength={10_000}
        multiline
        tall
      />
      <ErrorText error={save.error ?? remove.error} />
      <Button
        label="Save"
        disabled={!text.trim() || !hasChanges || remove.isPending}
        loading={save.isPending}
        onPress={() => save.mutate()}
      />
      {entry ? (
        <Button
          label="Delete"
          variant="text"
          disabled={save.isPending}
          loading={remove.isPending}
          onPress={() =>
            confirm({
              title: 'Delete this page?',
              message: 'You cannot get it back.',
              confirmLabel: 'Delete',
              onConfirm: () => remove.mutate(entry.id),
            })
          }
        />
      ) : null}
    </Screen>
  );
}
