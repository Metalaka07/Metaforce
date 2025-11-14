'use client';

import Image from 'next/image';
import { CartItem as CartItemType } from '@/types';
import { useCart } from '@/context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0 && newQuantity <= item.product.stock) {
      updateQuantity(item.product.id, newQuantity);
    }
  };

  return (
    <div className="flex gap-4 bg-white p-4 rounded-lg shadow-md">
      <div className="relative w-24 h-24 flex-shrink-0">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          className="object-cover rounded"
          sizes="96px"
        />
      </div>
      
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">{item.product.name}</h3>
          <p className="text-sm text-gray-600">{item.product.category}</p>
          <p className="text-blue-600 font-bold mt-1">
            {formatPrice(item.product.price)}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 transition"
              disabled={item.quantity <= 1}
            >
              -
            </button>
            <span className="w-12 text-center font-medium">{item.quantity}</span>
            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 transition"
              disabled={item.quantity >= item.product.stock}
            >
              +
            </button>
          </div>
          
          <button
            onClick={() => removeFromCart(item.product.id)}
            className="text-red-600 hover:text-red-700 font-medium text-sm"
          >
            Remove
          </button>
        </div>
      </div>
      
      <div className="flex flex-col justify-between items-end">
        <p className="font-bold text-lg text-gray-800">
          {formatPrice(item.product.price * item.quantity)}
        </p>
        <p className="text-xs text-gray-500">
          {item.product.stock - item.quantity} left
        </p>
      </div>
    </div>
  );
}
