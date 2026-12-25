import { memo, useId, useState, type ReactNode } from 'react';
import type { Book } from '@/_apis/kakao/book.type';
import { formatPrice } from '@/_utils/format-price';
import { Button, ExternalLinkButton } from '../ui/button';
import { AccordionIcon } from '../ui/icons';
import { BookCover } from './book-cover';
import { WishButton } from './wish-button';

interface BookItemProps {
  book: Book;
  isWished: boolean;
  onToggleWish: (book: Book) => void;
}

export const BookItem = memo(function BookItem({ book, isWished, onToggleWish }: BookItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasToggled, setHasToggled] = useState(false);
  const detailId = useId();
  const authors = book.authors.join(', ');

  const toggleButton = (
    <Button
      variant="gray"
      className="w-28.75"
      aria-expanded={isOpen}
      aria-controls={isOpen ? detailId : undefined}
      aria-label={`${book.title} 상세보기`}
      // 접힌 행과 펼친 행의 버튼은 서로 다른 요소라, 바뀔 때 키보드 포커스를 옮겨 준다.
      autoFocus={hasToggled}
      onClick={() => {
        setIsOpen((previous) => !previous);
        setHasToggled(true);
      }}
    >
      상세보기
      <AccordionIcon isOpen={isOpen} />
    </Button>
  );

  const cover = (
    <div className={`relative shrink-0 ${isOpen ? 'h-70 w-52.5' : 'h-17 w-12'}`}>
      <BookCover src={book.thumbnail} title={book.title} className="size-full" />
      <WishButton
        title={book.title}
        isWished={isWished}
        size={isOpen ? 'md' : 'sm'}
        onToggle={() => onToggleWish(book)}
      />
    </div>
  );

  if (!isOpen) {
    return (
      <li className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line py-4 md:h-25 md:flex-nowrap md:px-4 md:py-0 lg:gap-x-12 lg:pl-12">
        {cover}
        <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-4">
          <h2 className="truncate text-title3 font-bold">{book.title}</h2>
          <p className="max-w-full truncate text-body2 text-secondary md:max-w-40 md:shrink-0">
            {authors}
          </p>
        </div>
        <p className="text-title3 font-bold md:mr-2 md:text-right">
          {formatPrice(book.salePrice ?? book.price)}
        </p>
        <div className="ml-auto flex gap-2 md:ml-0">
          <PurchaseLink book={book} className="w-28.75" />
          {toggleButton}
        </div>
      </li>
    );
  }

  return (
    <li
      id={detailId}
      className="flex flex-col gap-6 border-b border-line py-6 md:min-h-86 md:flex-row md:justify-between md:px-4 md:pt-6 md:pb-10 lg:gap-8 lg:pl-13.5"
    >
      <div className="self-center md:self-start">{cover}</div>
      <div className="min-w-0 md:mt-5 md:flex-1 lg:mr-auto lg:max-w-90">
        <div className="flex flex-wrap items-center gap-x-4">
          <h2 className="text-title3 font-bold">{book.title}</h2>
          <p className="text-body2 text-subtitle">{authors}</p>
        </div>
        <h3 className="mt-4 text-body2 leading-6.5 font-bold">책 소개</h3>
        <p className="mt-3 text-small break-words whitespace-pre-line">
          {book.contents || '등록된 책 소개가 없습니다.'}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end justify-between gap-6 md:w-48 md:pt-0.5 lg:w-60">
        {toggleButton}
        <div className="flex w-full flex-col gap-7">
          <dl className="flex flex-col gap-2 pr-1 text-right">
            <PriceRow label="원가">
              {book.salePrice === null ? (
                <span className="text-title3 font-bold">{formatPrice(book.price)}</span>
              ) : (
                <del className="text-title3 font-[350]">{formatPrice(book.price)}</del>
              )}
            </PriceRow>
            {book.salePrice !== null && (
              <PriceRow label="할인가">
                <span className="text-title3 font-bold">{formatPrice(book.salePrice)}</span>
              </PriceRow>
            )}
          </dl>
          <PurchaseLink book={book} className="w-full" />
        </div>
      </div>
    </li>
  );
});

function PurchaseLink({ book, className }: { book: Book; className?: string }) {
  return (
    <ExternalLinkButton
      href={book.url}
      aria-label={`${book.title} 구매하기 (새 탭)`}
      className={className}
    >
      구매하기
    </ExternalLinkButton>
  );
}

function PriceRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <dt className="text-small text-subtitle">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
