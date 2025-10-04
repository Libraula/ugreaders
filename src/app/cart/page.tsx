"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice, comics } from "@/lib/data/comics";
import { useToast } from "@/contexts/ToastContext";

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
    <main className="comic-page mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-black comic-title text-foreground transform -rotate-1 mb-4">📚 Your Collection</h1>
      {items.length === 0 ? (
        <div className="comic-speech-bubble bg-card border-4 border-border rounded-3xl p-8 text-center transform rotate-1 shadow-2xl mt-8">
          <div className="text-6xl mb-4">📖</div>
          <h3 className="text-2xl font-black comic-title text-foreground mb-4">Your Collection is Empty!</h3>
          <p className="text-lg font-bold text-muted-foreground mb-6">
            Start building your amazing comic collection today!
          </p>
          <Link 
            href="/comics" 
            className="comic-button bg-destructive hover:bg-destructive/80 text-destructive-foreground font-black px-8 py-4 rounded-lg border-4 border-border shadow-lg transform hover:scale-105 transition-all duration-200 inline-block"
          >
            DISCOVER COMICS! 🚀
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((i, index) => {
              const c = getComic(i.productId)!;
              return (
                <div key={i.id} className={`comic-panel p-4 transform ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform`}>
                  <div className="flex gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={i.image} alt={i.name} className="h-32 w-24 rounded-lg object-cover border-2 border-border shadow-lg" />
                    <div className="flex-1">
                      <div className="font-black text-lg comic-title text-foreground">{i.name}</div>
                      <div className="text-lg font-bold text-green-600">{formatPrice(i.price)}</div>
                      <div className="mt-3 flex items-center gap-3">
                        <label htmlFor={`qty-${i.id}`} className="font-bold text-muted-foreground">Copies:</label>
                        <input
                          id={`qty-${i.id}`}
                          type="number"
                          min={1}
                          value={i.qty}
                          onChange={(e) => updateQty(i.productId, Math.max(1, Number(e.target.value)))}
                          className="w-16 rounded-lg border-2 border-border bg-background px-2 py-1 font-bold text-center text-foreground"
                        />
                        <button 
                          className="ml-auto comic-button bg-destructive hover:bg-destructive/80 text-destructive-foreground font-black px-4 py-2 rounded-lg border-2 border-border shadow-md transform hover:scale-105 transition-all duration-200 text-sm" 
                          onClick={() => handleRemoveItem(i.productId, i.name)}
                        >
                          REMOVE ❌
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <button 
              className="comic-button bg-muted hover:bg-muted/80 text-muted-foreground font-black px-4 py-2 rounded-lg border-2 border-border shadow-md transform hover:scale-105 transition-all duration-200 text-sm" 
              onClick={handleClearCart}
            >
              CLEAR COLLECTION 🗑️
            </button>
          </div>

          <aside className="comic-panel p-6 h-fit transform rotate-1 hover:rotate-0 transition-transform">
            <div className="text-center mb-4">
              <h3 className="text-2xl font-black comic-title text-foreground mb-2">💰 TOTAL</h3>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-lg text-muted-foreground">Collection Total:</span>
              <span className="text-2xl font-black comic-title text-green-600">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-sm font-bold text-muted-foreground mb-4 text-center bg-muted/20 border-2 border-border rounded-lg p-2">📦 Physical comics • Free shipping on orders over $50!</p>
            <Link 
              href="/checkout" 
              className="comic-button bg-primary hover:bg-primary/80 text-primary-foreground font-black px-6 py-4 rounded-lg border-4 border-border shadow-lg transform hover:scale-105 transition-all duration-200 w-full text-center block text-lg"
            >
              PURCHASE NOW! 💳
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}