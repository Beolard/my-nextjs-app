

export interface CartItem {
  _id: string;
  username: string;
  price: number;
  image?: string;
  quantity: number;
  
}

export interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}
