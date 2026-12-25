import { useSearchParams } from 'react-router';
import type { BookSearchTarget } from '@/_apis/kakao/book.type';
import { EmptyState } from '@/_components/ui/empty-state';
import { BookResults } from './_containers/book-results/book-results';

const TARGETS: readonly string[] = ['title', 'person', 'publisher'] satisfies BookSearchTarget[];

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query')?.trim() ?? '';
  const target = parseTarget(searchParams.get('target'));

  return (
    <>
      <title>도서 검색 | CERTICOS BOOKS</title>
      <h1 className="mb-4 text-title2 font-bold text-title">도서 검색</h1>
      <div className="mt-6">
        {query ? (
          <BookResults condition={{ query, target }} />
        ) : (
          <EmptyState message="검색어를 입력해 책을 찾아보세요." />
        )}
      </div>
    </>
  );
}

function parseTarget(value: string | null): BookSearchTarget | undefined {
  return value !== null && TARGETS.includes(value) ? (value as BookSearchTarget) : undefined;
}
