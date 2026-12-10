export interface CartItem {
  id: string;
  title: string;
  image: string;
  price: number;
  count: number;
}

export type PaymentMethod = "cash" | "online";

export interface FormErrors {
  city?: string;
  details?: string;
  phone?: string;
}