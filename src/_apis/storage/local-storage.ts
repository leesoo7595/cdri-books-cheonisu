export interface StorageStore<T> {
  getSnapshot: () => T;
  subscribe: (listener: () => void) => () => void;
  update: (updater: (previous: T) => T) => void;
}

export function createStorageStore<T>(
  key: string,
  fallback: T,
  parse: (value: unknown) => T,
): StorageStore<T> {
  const listeners = new Set<() => void>();
  let snapshot = read();

  function read(): T {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : parse(JSON.parse(raw));
    } catch {
      return fallback;
    }
  }

  function notify() {
    listeners.forEach((listener) => listener());
  }

  // storage 이벤트는 다른 탭에서 바뀐 경우에만 온다. key가 null이면 전체 삭제다.
  window.addEventListener('storage', (event) => {
    if (event.key !== key && event.key !== null) return;
    snapshot = read();
    notify();
  });

  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    update(updater) {
      snapshot = updater(snapshot);
      try {
        localStorage.setItem(key, JSON.stringify(snapshot));
      } catch {
        // 저장 공간이 없거나 막혀 있어도 현재 화면에서는 계속 동작하게 한다.
      }
      notify();
    },
  };
}
