
export const WISHLIST_EVENT = "wishlist-updated";

export function notifyWishlistUpdated() {
  window.dispatchEvent(new Event(WISHLIST_EVENT));
}
