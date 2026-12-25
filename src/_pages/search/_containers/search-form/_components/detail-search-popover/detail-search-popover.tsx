import { useEffect, useRef, useState } from 'react';
import type { BookSearchTarget } from '@/_apis/kakao/book.type';
import { Button } from '@/_components/ui/button';
import { CloseIcon } from '@/_components/ui/icons';
import { Input } from '@/_components/ui/input';
import { Select } from '@/_components/ui/select';

type DetailTarget = Exclude<BookSearchTarget, 'isbn'>;

const TARGET_OPTIONS: readonly { value: DetailTarget; label: string }[] = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
];

interface DetailSearchPopoverProps {
  onSearch: (query: string, target: DetailTarget) => void;
}

export function DetailSearchPopover({ onSearch }: DetailSearchPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [target, setTarget] = useState<DetailTarget>('title');
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function closeOnOutsidePress(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener('pointerdown', closeOnOutsidePress);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress);
  }, [isOpen]);

  function open() {
    setTarget('title');
    setQuery('');
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onKeyDown={(event) => {
        if (isOpen && event.key === 'Escape') close();
      }}
    >
      <Button
        ref={triggerRef}
        variant="outline"
        size="sm"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={isOpen ? close : open}
      >
        상세검색
      </Button>
      {isOpen && (
        <div
          role="dialog"
          aria-label="상세 검색"
          className="absolute top-full right-0 z-20 mt-3.75 w-90 max-w-[calc(100vw-2rem)] rounded-lg bg-white px-6 py-9 shadow-[0_4px_14px_6px_rgb(151_151_151/0.15)] md:right-1/2 md:translate-x-1/2"
        >
          <button
            type="button"
            aria-label="상세 검색 닫기"
            onClick={close}
            className="absolute top-2 right-2 text-subtitle"
          >
            <CloseIcon className="size-5" />
          </button>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!query.trim()) return;
              onSearch(query, target);
              close();
            }}
          >
            <div className="flex gap-1">
              <Select
                aria-label="검색 조건"
                value={target}
                options={TARGET_OPTIONS}
                onValueChange={setTarget}
                className="w-25 shrink-0"
              />
              <Input
                autoFocus
                aria-label="상세 검색어"
                placeholder="검색어 입력"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <Button type="submit" size="sm" className="mt-4 w-full">
              검색하기
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
