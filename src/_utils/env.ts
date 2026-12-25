export function getKakaoRestApiKey(): string {
  const key: unknown = import.meta.env.VITE_KAKAO_REST_API_KEY;
  if (typeof key !== 'string' || key.trim() === '') {
    throw new Error('.env에 VITE_KAKAO_REST_API_KEY를 설정해 주세요.');
  }
  return key.trim();
}
