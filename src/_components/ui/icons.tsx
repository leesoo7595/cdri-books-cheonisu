import type { SVGProps } from 'react';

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

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </Icon>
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

export function HeartIcon({ filled, ...props }: IconProps & { filled: boolean }) {
  return (
    <Icon {...props} fill={filled ? 'currentColor' : 'rgb(0 0 0 / 0.25)'}>
      <path d="M12 20.500 4.200 12.700a5 5 0 0 1 7.100-7.100l.7.700.7-.7a5 5 0 0 1 7.100 7.100Z" />
    </Icon>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.5} {...props}>
      <path d="M12 6.500C10 5 7 4.500 3 4.500v13.500c4 0 7 .5 9 2 2-1.500 5-2 9-2V4.500c-4 0-7 .5-9 2Zm0 0V20" />
    </Icon>
  );
}
