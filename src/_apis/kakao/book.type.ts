export type BookSearchTarget = 'title' | 'isbn' | 'publisher' | 'person';
export type BookSearchSort = 'accuracy' | 'latest';

export interface BookSearchParams {
  query: string;
  target?: BookSearchTarget;
  sort?: BookSearchSort;
  page?: number;
  size?: number;
}

export interface KakaoBookDocument {
  title: string;
  contents: string;
  url: string;
  isbn: string;
  authors: string[];
  publisher: string;
  thumbnail: string;
  price: number;
  sale_price: number;
}

export interface KakaoBookSearchResponse {
  meta: {
    total_count: number;
    pageable_count: number;
    is_end: boolean;
  };
  documents: KakaoBookDocument[];
}

export interface Book {
  id: string;
  title: string;
  authors: string[];
  publisher: string;
  contents: string;
  url: string;
  thumbnail: string;
  price: number;
  salePrice: number | null;
}

export interface BookSearchPage {
  books: Book[];
  totalCount: number;
  isEnd: boolean;
}
