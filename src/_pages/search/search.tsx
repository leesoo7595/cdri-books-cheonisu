import { useSearchParams } from 'react-router';
import type { BookSearchTarget } from '@/_apis/kakao/book.type';
import { EmptyState } from '@/_components/ui/empty-state';
import { ResultCount } from '@/_components/ui/result-count';
import { BookResults } from './_containers/book-results/book-results';
import { SearchForm } from './_containers/search-form/search-form';

const TARGETS: readonly string[] = ['title', 'person', 'publisher'] satisfies BookSearchTarget[];

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('query')?.trim() ?? '';
  const target = parseTarget(searchParams.get('target'));

  return (
    <>
      <title>도서 검색 | CERTICOS BOOKS</title>
      <h1 className="mb-7 text-title2 font-bold text-title">도서 검색</h1>
      <SearchForm
        condition={{ query, target }}
        onSearch={(next) =>
          setSearchParams(
            next.target ? { query: next.query, target: next.target } : { query: next.query },
            // 늦게 반영되면 그 사이 새로 입력한 검색어를 이전 값으로 덮어쓴다.
            { flushSync: true },
          )
        }
      />
      <div className="mt-6">
        {query ? (
          <BookResults condition={{ query, target }} />
        ) : (
          <>
            <ResultCount label="도서 검색 결과" count={0} />
            <EmptyState message="검색된 결과가 없습니다." />
          </>
        )}
      </div>
    </>
  );
}

function parseTarget(value: string | null): BookSearchTarget | undefined {
  return value !== null && TARGETS.includes(value) ? (value as BookSearchTarget) : undefined;
}
