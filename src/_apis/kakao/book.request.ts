import type {
  Book,
  BookSearchPage,
  BookSearchParams,
  KakaoBookDocument,
  KakaoBookSearchResponse,
} from './book.type';
import { kakaoGet } from './kakao-client';

export async function searchBooks(
  { query, target, sort = 'accuracy', page = 1, size = 10 }: BookSearchParams,
  signal?: AbortSignal,
): Promise<BookSearchPage> {
  const { meta, documents } = await kakaoGet<KakaoBookSearchResponse>(
    '/v3/search/book',
    { query, target, sort, page, size },
    signal,
  );

  return { books: documents.map(toBook), totalCount: meta.total_count, isEnd: meta.is_end };
}

function toBook(document: KakaoBookDocument): Book {
  const { title, authors, publisher, contents, url, isbn, thumbnail, price } = document;
  // 카카오는 할인가가 없는 책의 sale_price를 -1로 준다.
  const hasDiscount = document.sale_price > 0 && document.sale_price < price;

  return {
    id: isbn.trim() || url,
    title,
    authors,
    publisher,
    contents,
    url,
    thumbnail,
    price,
    salePrice: hasDiscount ? document.sale_price : null,
  };
}
