import { useSyncExternalStore } from 'react';
import { createStorageStore } from '@/_apis/storage/local-storage';

const MAX_HISTORY = 8;
const EMPTY: string[] = [];

const historyStore = createStorageStore<string[]>(
  'certicos-books:search-history',
  EMPTY,
  (value) =>
    Array.isArray(value)
      ? value.filter((item) => typeof item === 'string').slice(0, MAX_HISTORY)
      : EMPTY,
);

function addHistory(keyword: string) {
  historyStore.update((history) =>
    [keyword, ...history.filter((item) => item !== keyword)].slice(0, MAX_HISTORY),
  );
}

function removeHistory(keyword: string) {
  historyStore.update((history) => history.filter((item) => item !== keyword));
}

export function useSearchHistory() {
  const history = useSyncExternalStore(historyStore.subscribe, historyStore.getSnapshot);
  return { history, addHistory, removeHistory };
}
