import type { BookSearchParams } from '@/_apis/kakao/book.type';
import { BookItem } from '@/_components/book-item/book-item';
import { Button } from '@/_components/ui/button';
import { EmptyState } from '@/_components/ui/empty-state';
import { ResultCount } from '@/_components/ui/result-count';
import { ScrollTrigger } from '@/_components/ui/scroll-trigger';
import { Spinner } from '@/_components/ui/spinner';
import { useWishlist } from '@/_states/wishlist.state';
import { useBookSearchQuery } from './_states/book-search.query';

interface BookResultsProps {
  condition: Pick<BookSearchParams, 'query' | 'target'>;
}

export function BookResults({ condition }: BookResultsProps) {
  const { isWished, toggleWish } = useWishlist();
  const {
    data,
    isPending,
    isPlaceholderData,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useBookSearchQuery(condition);

  if (isPending) return <Spinner label="도서를 검색하는 중" />;

  if (!data) {
    return (
      <div role="alert">
        <EmptyState
          message="도서를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
          action={<Button onClick={() => void refetch()}>다시 시도</Button>}
        />
      </div>
    );
  }

  const { books, totalCount } = data;

  return (
    <section
      aria-label="도서 검색 결과"
      aria-busy={isPlaceholderData}
      className={isPlaceholderData ? 'opacity-50 transition-opacity' : undefined}
    >
      <ResultCount label="도서 검색 결과" count={totalCount} />
      {books.length === 0 ? (
        <EmptyState message="검색된 결과가 없습니다." />
      ) : (
        <ul className="mt-9">
          {books.map((book) => (
            <BookItem
              key={book.id}
              book={book}
              isWished={isWished(book.id)}
              onToggleWish={toggleWish}
            />
          ))}
        </ul>
      )}
      {isFetchingNextPage && <Spinner label="다음 도서를 불러오는 중" />}
      {isFetchNextPageError && !isFetchingNextPage && (
        <div role="alert" className="flex flex-col items-center gap-4 py-10">
          <p className="text-body2 text-secondary">다음 도서를 불러오지 못했습니다.</p>
          <Button size="sm" onClick={() => void fetchNextPage()}>
            다시 시도
          </Button>
        </div>
      )}
      {hasNextPage && !isFetching && !isFetchNextPageError && (
        <ScrollTrigger onReach={() => void fetchNextPage()} />
      )}
    </section>
  );
}
