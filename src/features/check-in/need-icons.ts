import type { IconName } from '@/components/ui/icon';
import type { Need } from '@/features/check-in/check-in-api';

export const NEED_ICONS: Record<Need, IconName> = {
  listening: 'chat',
  space: 'cloud',
  rest: 'moon',
  company: 'us',
  movement: 'leaf',
  writing: 'pen',
  unsure: 'question',
};
