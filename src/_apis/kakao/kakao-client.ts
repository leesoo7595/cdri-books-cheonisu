import { getKakaoRestApiKey } from '@/_utils/env';

const BASE_URL = 'https://dapi.kakao.com';

export class KakaoApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`카카오 API 요청에 실패했습니다. (${status})`);
    this.name = 'KakaoApiError';
    this.status = status;
  }
}

export async function kakaoGet<T>(
  path: string,
  params: Record<string, string | number | undefined>,
  signal?: AbortSignal,
): Promise<T> {
  const url = new URL(path, BASE_URL);
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(name, String(value));
  }

  const response = await fetch(url, {
    headers: { Authorization: `KakaoAK ${getKakaoRestApiKey()}` },
    signal,
  });
  if (!response.ok) throw new KakaoApiError(response.status);

  return (await response.json()) as T;
}
