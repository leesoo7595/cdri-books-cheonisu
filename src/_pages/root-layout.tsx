import { Outlet, ScrollRestoration } from 'react-router';
import { Gnb } from '@/_components/gnb/gnb';

export function RootLayout() {
  return (
    <>
      <Gnb />
      <main className="mx-auto max-w-content px-4 pt-8 pb-20 lg:pt-20">
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  );
}
