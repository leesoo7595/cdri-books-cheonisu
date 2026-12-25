import { HeartIcon } from '../ui/icons';

interface WishButtonProps {
  title: string;
  isWished: boolean;
  size: 'sm' | 'md';
  onToggle: () => void;
}

export function WishButton({ title, isWished, size, onToggle }: WishButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isWished}
      aria-label={`${title} 찜하기`}
      onClick={onToggle}
      // 아이콘보다 누르는 영역을 넓게 잡는다.
      className={`absolute ${size === 'sm' ? '-top-1.5 -right-1.5 p-1.5' : 'top-0 right-0 p-2'}`}
    >
      <HeartIcon filled={isWished} className={size === 'sm' ? 'size-4' : 'size-6'} />
    </button>
  );
}
