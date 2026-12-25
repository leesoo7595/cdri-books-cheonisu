import { CloseIcon } from '@/_components/ui/icons';

interface HistoryListProps {
  history: string[];
  onSelect: (keyword: string) => void;
  onRemove: (keyword: string) => void;
}

export function HistoryList({ history, onSelect, onRemove }: HistoryListProps) {
  return (
    <ul aria-label="최근 검색어" className="flex flex-col gap-4 pt-4 pr-6.25 pb-6 pl-12.75">
      {history.map((keyword) => (
        <li key={keyword} className="flex items-center gap-4 text-caption text-subtitle">
          <button
            type="button"
            onClick={() => onSelect(keyword)}
            className="min-w-0 flex-1 truncate text-left hover:text-body"
          >
            {keyword}
          </button>
          <button
            type="button"
            aria-label={`${keyword} 검색 기록 삭제`}
            onClick={() => onRemove(keyword)}
            className="text-title"
          >
            <CloseIcon className="size-6" />
          </button>
        </li>
      ))}
    </ul>
  );
}
