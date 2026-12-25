import { useCallback, useSyncExternalStore } from 'react';
import type { Book } from '@/_apis/kakao/book.type';
import { createStorageStore } from '@/_apis/storage/local-storage';

const EMPTY: Book[] = [];

const wishlistStore = createStorageStore<Book[]>('certicos-books:wishlist', EMPTY, (value) =>
  Array.isArray(value) ? value.filter(isBook) : EMPTY,
);

function isBook(value: unknown): value is Book {
  if (typeof value !== 'object' || value === null) return false;
  const book = value as Partial<Record<keyof Book, unknown>>;
  return (
    typeof book.id === 'string' &&
    typeof book.title === 'string' &&
    typeof book.url === 'string' &&
    typeof book.price === 'number' &&
    (book.salePrice === null || typeof book.salePrice === 'number') &&
    Array.isArray(book.authors)
  );
}

function toggleWish(book: Book) {
  wishlistStore.update((books) =>
    books.some(({ id }) => id === book.id)
      ? books.filter(({ id }) => id !== book.id)
      : [book, ...books],
  );
}

export function useWishlist() {
  const books = useSyncExternalStore(wishlistStore.subscribe, wishlistStore.getSnapshot);
  const isWished = useCallback((id: string) => books.some((book) => book.id === id), [books]);

  return { books, isWished, toggleWish };
}
