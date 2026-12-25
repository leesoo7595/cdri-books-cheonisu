import { useRef, useState } from 'react';
import { ChevronDownIcon } from './icons';

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onValueChange: (value: T) => void;
  className?: string;
}

export function Select<T extends string>({
  label,
  value,
  options,
  onValueChange,
  className = '',
}: SelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const selected = options.find((option) => option.value === value);

  function close() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      className={`relative ${className}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (!isOpen || event.key !== 'Escape') return;
        // 목록만 닫고, 이 컴포넌트를 감싼 팝업까지 닫히지 않게 한다.
        event.stopPropagation();
        close();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}: ${selected?.label ?? ''}`}
        aria-expanded={isOpen}
        onClick={(event) => {
          // Safari는 버튼을 눌러도 포커스를 주지 않아 onBlur로 닫을 수 없다.
          event.currentTarget.focus();
          setIsOpen((previous) => !previous);
        }}
        className="flex h-9 w-full items-center justify-between border-b border-line pr-1 pl-2 text-body2 font-bold"
      >
        {selected?.label}
        <ChevronDownIcon className="size-5 text-subtitle" />
      </button>
      {isOpen && (
        <ul
          aria-label={label}
          onMouseDown={(event) => event.preventDefault()}
          className="absolute top-full left-0 z-10 mt-1.5 w-full bg-white shadow-[0_0_8px_rgb(0_0_0/0.15)]"
        >
          {options
            .filter((option) => option.value !== value)
            .map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => {
                    onValueChange(option.value);
                    close();
                  }}
                  className="h-7.5 w-full px-2 text-left text-body2 text-subtitle hover:bg-surface"
                >
                  {option.label}
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
