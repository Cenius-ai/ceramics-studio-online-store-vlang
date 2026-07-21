'use client';

import { useState, type FormEvent } from 'react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import type { OrderResult } from '@/lib/orderTypes';

interface FormErrors {
  customerName?: string;
  customerEmail?: string;
  shippingAddress?: string;
  server?: string;
}

type CheckoutPhase = 'form' | 'payment' | 'submitting' | 'success';

export function CheckoutForm({ onSuccess }: { onSuccess: (result: OrderResult) => void }) {
  const { items, subtotal, clearCart } = useCart();
  const [phase, setPhase] = useState<CheckoutPhase>('form');
  const [errors, setErrors] = useState<FormErrors>({});

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [paymentError, setPaymentError] = useState('');

  const validateForm = (): boolean => {
    const errs: FormErrors = {};
    if (!customerName.trim()) errs.customerName = 'Name is required';
    if (!customerEmail.trim() || !customerEmail.includes('@')) errs.customerEmail = 'Valid email is required';
    if (!shippingAddress.trim()) errs.shippingAddress = 'Shipping address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinueToPayment = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setPhase('payment');
    }
  };

  const handlePaymentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPaymentError('');

    if (!cardNumber.trim() || cardNumber.replace(/\s/g, '').length < 13) {
      setPaymentError('Please enter a valid card number');
      return;
    }
    if (!expiry.trim() || !expiry.includes('/')) {
      setPaymentError('Please enter a valid expiry (MM/YY)');
      return;
    }
    if (!cvc.trim() || cvc.length < 3) {
      setPaymentError('Please enter a valid CVC');
      return;
    }

    const cleaned = cardNumber.replace(/\s/g, '');
    if (cleaned === '4000000000000002') {
      setPaymentError('Card declined. Please try a different card.');
      return;
    }

    if (cleaned === '4242424242424242' || cleaned.length >= 15) {
      setPhase('submitting');
      try {
        const res = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerName: customerName.trim(),
            customerEmail: customerEmail.trim(),
            shippingAddress: shippingAddress.trim(),
            items: items.map((i) => ({
              productId: i.productId,
              name: i.name,
              price: i.price,
              quantity: i.quantity,
            })),
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setErrors({ server: data.error || 'Checkout failed' });
          setPhase('form');
          return;
        }

        clearCart();
        onSuccess(data);
        setPhase('success');
      } catch {
        setErrors({ server: 'Network error. Please try again.' });
        setPhase('form');
      }
    } else {
      setPaymentError('Please enter a valid card number');
    }
  };

  if (items.length === 0 && phase !== 'success') {
    return (
      <div className="text-center py-12">
        <p className="font-body text-lg text-muted-foreground">Your cart is empty.</p>
      </div>
    );
  }

  if (phase === 'form') {
    return (
      <form onSubmit={handleContinueToPayment} className="space-y-6" noValidate>
        {errors.server && (
          <div className="p-4 rounded-card bg-destructive/10 border border-destructive/30 text-destructive font-body text-sm" role="alert">
            {errors.server}
          </div>
        )}

        <div>
          <label htmlFor="customerName" className="block font-heading font-semibold text-sm text-foreground mb-2">
            Full Name
          </label>
          <input
            id="customerName"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full px-4 py-3 rounded-btn border border-border bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
            placeholder="Rosa Okafor"
            autoComplete="name"
          />
          {errors.customerName && <p className="mt-1 font-body text-sm text-destructive">{errors.customerName}</p>}
        </div>

        <div>
          <label htmlFor="customerEmail" className="block font-heading font-semibold text-sm text-foreground mb-2">
            Email
          </label>
          <input
            id="customerEmail"
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-btn border border-border bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
            placeholder="rosa@example.com"
            autoComplete="email"
          />
          {errors.customerEmail && <p className="mt-1 font-body text-sm text-destructive">{errors.customerEmail}</p>}
        </div>

        <div>
          <label htmlFor="shippingAddress" className="block font-heading font-semibold text-sm text-foreground mb-2">
            Shipping Address
          </label>
          <textarea
            id="shippingAddress"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 rounded-btn border border-border bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors resize-y"
            placeholder="123 Mountain Road, Asheville, NC 28801"
            autoComplete="street-address"
          />
          {errors.shippingAddress && <p className="mt-1 font-body text-sm text-destructive">{errors.shippingAddress}</p>}
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex justify-between items-center">
            <span className="font-heading font-semibold text-sm text-foreground">Subtotal ({items.length} items)</span>
            <span className="font-heading font-bold text-lg text-accent tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <p className="font-body text-xs text-muted-foreground mt-1">Shipping calculated at next step</p>
        </div>

        <button
          type="submit"
          className="w-full px-8 py-3 rounded-btn bg-accent text-on-accent font-heading font-bold text-sm uppercase tracking-wide btn-press hover:brightness-110 transition-all duration-150"
        >
          Continue to Payment
        </button>
      </form>
    );
  }

  if (phase === 'payment' || phase === 'submitting') {
    return (
      <form onSubmit={handlePaymentSubmit} className="space-y-6" noValidate>
        <div className="p-5 rounded-card bg-card border border-border">
          <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Order Summary</h3>
          <ul className="space-y-2 mb-3">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between font-body text-sm">
                <span className="text-foreground">{item.name} × {item.quantity}</span>
                <span className="text-muted-foreground tabular-nums">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-border pt-3 flex justify-between">
            <span className="font-heading font-bold text-sm text-foreground">Total</span>
            <span className="font-heading font-bold text-lg text-accent tabular-nums">{formatPrice(subtotal)}</span>
          </div>
        </div>

        <p className="font-body text-xs text-muted-foreground bg-secondary/50 p-3 rounded-btn">
          <strong>Demo checkout — no real payment.</strong> Use test card{' '}
          <code className="bg-muted px-1 rounded font-mono text-xs">4242 4242 4242 4242</code> to succeed, or{' '}
          <code className="bg-muted px-1 rounded font-mono text-xs">4000 0000 0000 0002</code> to simulate a decline.
        </p>

        {paymentError && (
          <div className="p-4 rounded-card bg-destructive/10 border border-destructive/30 text-destructive font-body text-sm" role="alert">
            {paymentError}
          </div>
        )}

        <div>
          <label htmlFor="cardNumber" className="block font-heading font-semibold text-sm text-foreground mb-2">
            Card Number
          </label>
          <input
            id="cardNumber"
            type="text"
            inputMode="numeric"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full px-4 py-3 rounded-btn border border-border bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors font-mono"
            placeholder="4242 4242 4242 4242"
            maxLength={19}
            autoComplete="cc-number"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expiry" className="block font-heading font-semibold text-sm text-foreground mb-2">
              Expiry
            </label>
            <input
              id="expiry"
              type="text"
              inputMode="numeric"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="w-full px-4 py-3 rounded-btn border border-border bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors font-mono"
              placeholder="MM/YY"
              maxLength={5}
              autoComplete="cc-exp"
            />
          </div>
          <div>
            <label htmlFor="cvc" className="block font-heading font-semibold text-sm text-foreground mb-2">
              CVC
            </label>
            <input
              id="cvc"
              type="text"
              inputMode="numeric"
              value={cvc}
              onChange={(e) => setCvc(e.target.value)}
              className="w-full px-4 py-3 rounded-btn border border-border bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors font-mono"
              placeholder="123"
              maxLength={4}
              autoComplete="cc-csc"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={phase === 'submitting'}
          className="w-full px-8 py-3 rounded-btn bg-accent text-on-accent font-heading font-bold text-sm uppercase tracking-wide btn-press hover:brightness-110 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {phase === 'submitting' ? 'Processing…' : `Pay ${formatPrice(subtotal)}`}
        </button>

        <button
          type="button"
          onClick={() => setPhase('form')}
          className="w-full px-8 py-3 rounded-btn bg-secondary text-on-secondary font-heading font-bold text-sm uppercase tracking-wide btn-press hover:bg-muted transition-colors duration-150"
        >
          Back to Details
        </button>
      </form>
    );
  }

  return null;
}
