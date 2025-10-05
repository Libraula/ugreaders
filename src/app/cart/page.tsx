"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice, comics } from "@/lib/data/comics";
import { useToast } from "@/contexts/ToastContext";
import { ShoppingCart, Minus, Plus, Trash2, ArrowLeft, Lock, Package } from "lucide-react";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, clear } = useCart();
  const { success, info } = useToast();

  const getComic = (id: string) => comics.find((c) => c.id === id);

  const handleRemoveItem = (comicId: string, comicTitle: string) => {
    removeItem(comicId);
    success("Comic removed", `${comicTitle} has been removed from your collection.`);
  };

  const handleClearCart = () => {
    if (items.length > 0) {
      clear();
      info("Collection cleared", "All comics have been removed from your collection.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            href="/comics" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Continue Shopping</span>
          </Link>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <ShoppingCart className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Shopping Cart</h1>
              <p className="text-sm text-muted-foreground mt-1">
                {items.length} {items.length === 1 ? 'item' : 'items'} in your collection
              </p>
            </div>
          </div>
        </div>
        
        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="max-w-lg mx-auto">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center mx-auto">
                  <ShoppingCart className="w-10 h-10 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">0</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h3>
              <p className="text-muted-foreground mb-10 leading-relaxed">
                Start building your physical comic collection today! Discover our curated selection of premium comics and graphic novels.
              </p>
              <Link 
                href="/comics" 
                className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground px-10 py-4 rounded-2xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 group"
              >
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Explore Comics
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="xl:col-span-2">
              <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg overflow-hidden">
                <div className="p-6 border-b border-border/50">
                  <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <Package className="w-5 h-5 text-primary" />
                    Items in your cart
                  </h2>
                </div>
                
                <div className="divide-y divide-border/50">
                  {items.map((i) => {
                    const c = getComic(i.productId)!;
                    return (
                      <div key={i.id} className="p-6 flex flex-col sm:flex-row gap-4 hover:bg-accent/30 transition-all duration-200 group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <div className="relative">
                          <img 
                            src={i.image} 
                            alt={i.name} 
                            className="h-40 w-28 sm:h-32 sm:w-24 rounded-xl object-cover border border-border/50 shadow-md flex-shrink-0 group-hover:shadow-lg transition-shadow" 
                          />
                          <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                            {i.qty}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">{i.name}</h3>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">Physical Comic</span>
                          </div>
                          <div className="text-2xl font-bold text-primary mb-4">{formatPrice(i.price)}</div>
                          
                          {/* Quantity Controls */}
                          <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center bg-muted/50 rounded-xl overflow-hidden">
                                <button 
                                  onClick={() => updateQty(i.productId, Math.max(1, i.qty - 1))}
                                  className="w-10 h-10 flex items-center justify-center hover:bg-accent transition-colors"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-12 text-center font-semibold text-foreground bg-background/50 h-10 flex items-center justify-center">{i.qty}</span>
                                <button 
                                  onClick={() => updateQty(i.productId, i.qty + 1)}
                                  className="w-10 h-10 flex items-center justify-center hover:bg-accent transition-colors"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                              
                              <button 
                                onClick={() => handleRemoveItem(i.productId, i.name)}
                                className="inline-flex items-center gap-2 text-destructive hover:text-destructive/80 transition-colors text-sm font-medium bg-destructive/5 hover:bg-destructive/10 px-3 py-2 rounded-lg"
                              >
                                <Trash2 className="w-4 h-4" />
                                Remove
                              </button>
                            </div>
                            
                            <div className="text-right">
                              <div className="text-2xl font-bold text-primary">
                                {formatPrice(i.price * i.qty)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="p-6 border-t border-border/50 bg-muted/10">
                  <button 
                    onClick={handleClearCart}
                    className="inline-flex items-center gap-2 text-destructive hover:text-destructive/80 transition-all duration-200 text-sm font-medium bg-destructive/5 hover:bg-destructive/10 px-4 py-2 rounded-lg hover:scale-105"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear entire cart
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="xl:col-span-1">
              <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-xl sticky top-6">
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Order Summary
                  </h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="bg-muted/20 rounded-xl p-4 space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal ({items.reduce((sum, item) => sum + item.qty, 0)} items)</span>
                        <span className="text-foreground font-semibold">{formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Package className="w-3 h-3" />
                          Shipping
                        </span>
                        <span className="text-foreground font-semibold">
                          {subtotal >= 50 ? (
                            <span className="text-green-600 flex items-center gap-1">
                              <span className="text-xs">✓</span> Free
                            </span>
                          ) : formatPrice(9.99)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tax</span>
                        <span className="text-foreground font-semibold">{formatPrice(subtotal * 0.08)}</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-foreground">Total</span>
                        <span className="text-2xl font-bold text-primary">
                          {formatPrice(subtotal + (subtotal >= 50 ? 0 : 9.99) + (subtotal * 0.08))}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl p-4 border border-green-500/20">
                      <div className="flex items-center gap-2 text-sm text-foreground mb-2">
                        <Lock className="w-4 h-4 text-green-600" />
                        <span className="font-medium">Secure checkout</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Physical comics delivered safely • {subtotal >= 50 ? '🎉 Free shipping applied!' : '📦 Free shipping on orders over $50'}
                      </p>
                    </div>
                  </div>
                  
                  <Link 
                    href="/checkout" 
                    className="w-full bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-4 rounded-2xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 text-center block group"
                  >
                    <span className="flex items-center justify-center gap-2">
                      Proceed to Checkout
                      <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                  
                  <Link 
                    href="/comics" 
                    className="w-full mt-4 text-center text-primary hover:text-primary/80 transition-colors text-sm font-medium block py-2 rounded-lg hover:bg-primary/5"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}