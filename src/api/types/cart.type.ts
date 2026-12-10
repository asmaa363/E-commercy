export type CartItemType = {
  count: number;
  price: number;
  product: {
    id: string;
    title: string;
    imageCover: string;
    category: { name: string };
  };
};

export type CartType = {
  numOfCartItems: number;
  data: {
    totalCartPrice: number;
    products: CartItemType[];
  };
};