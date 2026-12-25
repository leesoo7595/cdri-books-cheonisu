import { Link, NavLink } from 'react-router';

const MENUS = [
  { to: '/', label: '도서 검색' },
  { to: '/wishlist', label: '내가 찜한 책' },
];

export function Gnb() {
  return (
    <header className="flex flex-wrap items-center gap-x-10 gap-y-3 px-4 py-6 md:relative md:h-20 md:px-[8.33%] md:py-0">
      <Link to="/" className="text-title1 font-bold">
        CERTICOS BOOKS
      </Link>
      <nav aria-label="주 메뉴" className="md:absolute md:top-6.5 md:left-[39.95%]">
        <ul className="flex gap-10 md:gap-14">
          {MENUS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `inline-block border-b pb-1.5 text-body1 ${isActive ? 'border-primary' : 'border-transparent'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
