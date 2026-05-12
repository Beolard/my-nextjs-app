export interface Product {
  _id: string;
  username: string;
  price: number;
  image?: string;
  description?: string;
  category: string;
  subcategory: string;
  isBestsellers?: boolean;
  createdAt?: string;
}
