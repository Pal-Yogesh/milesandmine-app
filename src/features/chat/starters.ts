/** Ways to ask for closeness without blame. They fill the composer and are never sent on their own. */
export const STARTERS = [
  { label: 'I miss you', text: 'I miss you. Could we find some time to talk today?' },
  { label: 'Plan a call', text: 'I would love a call with you. When would suit you?' },
  { label: 'Thinking of you', text: 'No need to reply now. I am just thinking of you.' },
  { label: 'Thank you', text: 'Thank you for being you. I noticed what you did today.' },
  { label: 'Hard day', text: 'Today was hard. Could you just listen for a bit when you are free?' },
] as const;
