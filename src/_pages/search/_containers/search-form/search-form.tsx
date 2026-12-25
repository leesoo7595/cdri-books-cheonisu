import { useState } from 'react';
import type { BookSearchParams } from '@/_apis/kakao/book.type';
import { DetailSearchPopover } from './_components/detail-search-popover/detail-search-popover';
import { SearchInput } from './_components/search-input/search-input';
import { useSearchHistory } from './_states/search-history.state';

type SearchCondition = Pick<BookSearchParams, 'query' | 'target'>;

interface SearchFormProps {
  condition: SearchCondition;
  onSearch: (condition: SearchCondition) => void;
}

export function SearchForm({ condition, onSearch }: SearchFormProps) {
  const appliedKeyword = condition.target ? '' : condition.query;
  const [keyword, setKeyword] = useState(appliedKeyword);
  const [syncedKeyword, setSyncedKeyword] = useState(appliedKeyword);
  const { history, addHistory, removeHistory } = useSearchHistory();

  // 뒤로 가기처럼 URL이 바깥에서 바뀌면 입력창도 맞춘다.
  if (syncedKeyword !== appliedKeyword) {
    setSyncedKeyword(appliedKeyword);
    setKeyword(appliedKeyword);
  }

  function searchAll(value: string) {
    const query = value.trim();
    setKeyword(query);
    addHistory(query);
    onSearch({ query });
  }

  return (
    <div className="flex max-w-142 items-center gap-4">
      <SearchInput
        value={keyword}
        history={history}
        onChange={setKeyword}
        onSearch={searchAll}
        onRemoveHistory={removeHistory}
      />
      <DetailSearchPopover
        onSearch={(value, target) => {
          setKeyword('');
          onSearch({ query: value.trim(), target });
        }}
      />
    </div>
  );
}
