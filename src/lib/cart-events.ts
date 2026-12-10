export const CART_EVENT = "cart:updated";

export const notifyCartUpdated = () => window.dispatchEvent(new Event(CART_EVENT));