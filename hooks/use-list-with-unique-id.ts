import { useMemo } from 'react';

import { getListWithUniqId } from '../utils';
import type { TWithUniqId } from '../types';

export const useListWithUniqId = <T extends object>(list?: readonly T[]): TWithUniqId<T>[] => {
  return useMemo(() => getListWithUniqId(list), [list]);
};