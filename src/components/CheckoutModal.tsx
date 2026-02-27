import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, CheckCircle2 } from 'lucide-react';

interface Props {
  cart: CartItem[];
  onClose: () => void;
  onSuccess: (paymentMethod: string) => void;
}

export function CheckoutModal({ cart, onClose, onSuccess }: Props) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.18);
  const shippingFee = subtotal > 5000 ? 0 : 150;
  const total = subtotal + tax + shippingFee;

  const paymentOptions = [
    { id: 'cod', label: 'Cash on Delivery' },
    { id: 'upi', label: 'UPI' },
    { id: 'phonepe', label: 'PhonePe' },
    { id: 'paytm', label: 'Paytm' },
    { id: 'gpay', label: 'Google Pay' },
    { id: 'other', label: 'Other Payment Apps' },
  ];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-8 border-b border-stone-200 flex justify-between items-center">
          <h2 className="text-2xl font-serif italic">Checkout</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-stone-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          <div className="mb-8">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4 text-sm text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal ({cart.length} items)</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (18% GST)</span>
                <span>₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee.toLocaleString('en-IN')}`}</span>
              </div>
            </div>
            <div className="flex justify-between items-end pt-4 border-t border-stone-100">
              <span className="text-stone-500 font-medium uppercase tracking-widest text-sm">Total Amount</span>
              <span className="text-3xl font-serif">₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              {paymentOptions.map(option => (
                <button
                  key={option.id}
                  onClick={() => setPaymentMethod(option.id)}
                  className={`p-4 border text-sm font-medium flex items-center gap-3 transition-all ${
                    paymentMethod === option.id
                      ? 'border-stone-900 bg-stone-50 text-stone-900'
                      : 'border-stone-200 hover:border-stone-300 text-stone-500'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    paymentMethod === option.id ? 'border-stone-900' : 'border-stone-300'
                  }`}>
                    {paymentMethod === option.id && <div className="w-2 h-2 rounded-full bg-stone-900" />}
                  </div>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => onSuccess(paymentMethod)}
            className="w-full bg-stone-900 hover:bg-black text-white py-4 font-bold uppercase tracking-widest text-sm transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
}
