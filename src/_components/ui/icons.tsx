import type { SVGProps } from 'react';
import bookUrl from './assets/book.png';
import chevronUrl from './assets/chevron.svg';
import likeFillUrl from './assets/like-fill.svg';
import likeLineUrl from './assets/like-line.svg';
import searchUrl from './assets/search.svg';

type IconProps = SVGProps<SVGSVGElement>;

function Icon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

interface ImageIconProps {
  className?: string;
}

export function SearchIcon({ className }: ImageIconProps) {
  return <img src={searchUrl} alt="" className={className} />;
}

export function AccordionIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span className="flex h-2 w-3.5 items-center justify-center">
      <img src={chevronUrl} alt="" className={isOpen ? '-rotate-90' : 'rotate-90'} />
    </span>
  );
}

export function HeartIcon({ filled, className }: ImageIconProps & { filled: boolean }) {
  return <img src={filled ? likeFillUrl : likeLineUrl} alt="" className={className} />;
}

export function BookIcon({ className }: ImageIconProps) {
  return <img src={bookUrl} alt="" className={className} />;
}
