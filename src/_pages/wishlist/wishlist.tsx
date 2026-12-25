import { WishlistResults } from './_containers/wishlist-results/wishlist-results';

export function WishlistPage() {
  return (
    <>
      <title>내가 찜한 책 | CERTICOS BOOKS</title>
      <h1 className="mb-6 text-title2 font-bold text-title">내가 찜한 책</h1>
      <WishlistResults />
    </>
  );
}
