import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { KakaoApiError } from './_apis/kakao/kakao-client';
import { Spinner } from './_components/ui/spinner';
import { RootLayout } from './_pages/root-layout';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      // 기본값(online)은 오프라인에서 요청을 멈춰 에러 화면이 나오지 않는다.
      networkMode: 'always',
      retry: (failureCount, error) =>
        error instanceof KakaoApiError && error.status >= 500 && failureCount < 2,
    },
  },
});

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    hydrateFallbackElement: <Spinner />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('./_pages/search/search')).SearchPage }),
      },
      {
        path: 'wishlist',
        lazy: async () => ({
          Component: (await import('./_pages/wishlist/wishlist')).WishlistPage,
        }),
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
