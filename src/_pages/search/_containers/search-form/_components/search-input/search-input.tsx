import { useRef, useState } from 'react';
import { SearchIcon } from '@/_components/ui/icons';
import { HistoryList } from '../history-list/history-list';

interface SearchInputProps {
  value: string;
  history: string[];
  onChange: (value: string) => void;
  onSearch: (keyword: string) => void;
  onRemoveHistory: (keyword: string) => void;
}

export function SearchInput({
  value,
  history,
  onChange,
  onSearch,
  onRemoveHistory,
}: SearchInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isHistoryOpen = isFocused && history.length > 0;

  function search(keyword: string) {
    if (!keyword.trim()) return;
    onSearch(keyword);
    setIsFocused(false);
  }

  return (
    <form
      role="search"
      className="relative h-12.5 min-w-0 flex-1"
      onSubmit={(event) => {
        event.preventDefault();
        search(value);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsFocused(false);
      }}
    >
      <div className="absolute inset-x-0 top-0 z-10 rounded-3xl bg-surface">
        <div className="flex h-12.5 items-center gap-3 px-3">
          <SearchIcon className="size-6 shrink-0 text-title" />
          <input
            ref={inputRef}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="검색어"
            placeholder="검색어를 입력하세요"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onFocus={() => setIsFocused(true)}
            onClick={() => setIsFocused(true)}
            className="min-w-0 flex-1 bg-transparent text-caption outline-none placeholder:text-subtitle"
          />
        </div>
        {isHistoryOpen && (
          // Safari는 버튼을 눌러도 포커스를 주지 않아, 막지 않으면 클릭 전에 목록이 닫힌다.
          <div onMouseDown={(event) => event.preventDefault()}>
            <HistoryList
              history={history}
              onSelect={search}
              onRemove={(keyword) => {
                inputRef.current?.focus();
                onRemoveHistory(keyword);
              }}
            />
          </div>
        )}
      </div>
    </form>
  );
}
