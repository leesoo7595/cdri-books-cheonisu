import { keepPreviousData, useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';
import { searchBooks } from '@/_apis/kakao/book.request';
import type { Book, BookSearchPage, BookSearchParams } from '@/_apis/kakao/book.type';

const PAGE_SIZE = 10;
const MAX_PAGE = 50;

type BookSearchCondition = Pick<BookSearchParams, 'query' | 'target' | 'sort'>;

export function useBookSearchQuery({ query, target, sort = 'accuracy' }: BookSearchCondition) {
  return useInfiniteQuery({
    queryKey: ['books', 'search', { query, target, sort }],
    queryFn: ({ pageParam, signal }) =>
      searchBooks({ query, target, sort, page: pageParam, size: PAGE_SIZE }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _pages, page) =>
      lastPage.isEnd || page >= MAX_PAGE ? undefined : page + 1,
    placeholderData: keepPreviousData,
    select: toSearchResult,
  });
}

function toSearchResult({ pages }: InfiniteData<BookSearchPage>) {
  // 카카오는 페이지 사이에 같은 책을 겹쳐 주기도 한다.
  const booksById = new Map<string, Book>();
  for (const book of pages.flatMap((page) => page.books)) {
    if (!booksById.has(book.id)) booksById.set(book.id, book);
  }
  return { books: [...booksById.values()], totalCount: pages[0]?.totalCount ?? 0 };
}
