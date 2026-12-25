import { useState } from 'react';
import { BookItem } from '@/_components/book-item/book-item';
import { EmptyState } from '@/_components/ui/empty-state';
import { ResultCount } from '@/_components/ui/result-count';
import { ScrollTrigger } from '@/_components/ui/scroll-trigger';
import { useWishlist } from '@/_states/wishlist.state';

const PAGE_SIZE = 10;

export function WishlistResults() {
  const { books, isWished, toggleWish } = useWishlist();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  return (
    <section aria-label="찜한 책 목록">
      <ResultCount label="찜한 책" count={books.length} />
      {books.length === 0 ? (
        <EmptyState message="찜한 책이 없습니다." />
      ) : (
        <ul className="mt-9">
          {books.slice(0, visibleCount).map((book) => (
            <BookItem
              key={book.id}
              book={book}
              isWished={isWished(book.id)}
              onToggleWish={toggleWish}
            />
          ))}
        </ul>
      )}
      {visibleCount < books.length && (
        <ScrollTrigger
          key={visibleCount}
          onReach={() => setVisibleCount((previous) => previous + PAGE_SIZE)}
        />
      )}
    </section>
  );
}
