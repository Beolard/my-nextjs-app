"use client";

import Link from "next/link";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCart } from "@/context/CartContext";

const CartButton = () => {
  const { cartItems, loading } = useCart();

  // Calculate total quantity
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link href="/cart" className="relative inline-flex items-center">
      <FontAwesomeIcon
        icon={faCartShopping}
        className="text-2xl text-gray-700 transition-colors duration-200"
      />

      {!loading && cartCount > 0 && (
        <span className="absolute -top-2 -right-3 bg-yellow-300 text-black text-xs font-semibold px-2 py-[2px] rounded-full shadow-sm">
          {cartCount}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
