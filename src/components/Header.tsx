"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { ShoppingCart, Library, BookOpen, User, Menu } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const { count } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Brand Section - Clean Modern Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-foreground">
                ComicStore
              </span>
              <span className="text-xs text-muted-foreground -mt-1">
                Physical Comics
              </span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <Link 
              href="/comics" 
              className="px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              Browse Comics
            </Link>
            <Link 
              href="/library" 
              className="px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              My Library
            </Link>
          </nav>
          
          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Cart Button - Clean Design */}
            <Link 
              href="/cart" 
              className="relative flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-xs font-medium text-white">
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg hover:bg-accent transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <nav className="flex flex-col py-4 space-y-1">
              <Link 
                href="/comics" 
                className="px-4 py-3 font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors rounded-lg mx-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Browse Comics
              </Link>
              <Link 
                href="/library" 
                className="px-4 py-3 font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors rounded-lg mx-4"
                onClick={() => setIsMenuOpen(false)}
              >
                My Library
              </Link>
              {count > 0 && (
                <div className="px-4 py-2 mt-2 border-t border-border text-sm text-muted-foreground">
                  {count} {count === 1 ? 'item' : 'items'} in cart
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}