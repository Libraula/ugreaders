"use client";

import { comics, formatPrice } from "@/lib/data/comics";
import { useMemo } from "react";
import { notFound, useParams } from "next/navigation";
import { useCart } from "@/lib/cart";
import ImageGallery from "@/components/ImageGallery";
import { useToast } from "@/contexts/ToastContext";
import { Star, ShoppingCart, ArrowLeft, Calendar, User, Palette, Hash, Book, Package } from "lucide-react";
import Link from "next/link";

export default function ComicDetailPage() {
  const params = useParams<{ slug: string }>();
  const comic = useMemo(() => comics.find((c) => c.slug === params.slug), [params.slug]);
  const { addItem } = useCart();
  const { success, error } = useToast();

  if (!comic) return notFound();

  const handleAddToCart = () => {
    try {
      // Convert comic to the format expected by cart (which expects Product interface)
      const cartItem = {
        id: comic.id,
        slug: comic.slug,
        name: comic.title,
        price: comic.price,
        category: comic.genre as any, // Type assertion for compatibility
        images: comic.coverImages,
        shortDescription: comic.shortDescription,
        description: comic.description,
        specs: comic.specs
      };
      addItem(cartItem, 1);
      success(
        "Added to cart!",
        `${comic.title} has been added to your cart.`
      );
    } catch (err) {
      error(
        "Failed to add to cart",
        "Please try again."
      );
    }
  };

  // Genre styling with professional theme
  const genreStyles = {
    superhero: { bg: "bg-blue-600", textColor: "text-blue-600", bgLight: "bg-blue-600/10" },
    manga: { bg: "bg-pink-600", textColor: "text-pink-600", bgLight: "bg-pink-600/10" },
    fantasy: { bg: "bg-emerald-600", textColor: "text-emerald-600", bgLight: "bg-emerald-600/10" },
    horror: { bg: "bg-red-600", textColor: "text-red-600", bgLight: "bg-red-600/10" },
    "sci-fi": { bg: "bg-indigo-600", textColor: "text-indigo-600", bgLight: "bg-indigo-600/10" },
    adventure: { bg: "bg-orange-600", textColor: "text-orange-600", bgLight: "bg-orange-600/10" },
    romance: { bg: "bg-rose-600", textColor: "text-rose-600", bgLight: "bg-rose-600/10" }
  };
  
  const style = genreStyles[comic.genre] || genreStyles.adventure;

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link 
            href="/comics" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Comics
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Comic Cover Gallery */}
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <ImageGallery 
              images={comic.coverImages} 
              productName={comic.title} 
            />
          </div>

          {/* Comic Details */}
          <div className="space-y-8">
            {/* Title and Genre */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className={`${style.bg} text-white px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wide`}>
                  {comic.genre}
                </span>
                {comic.rating && (
                  <div className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">{comic.rating}</span>
                  </div>
                )}
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-3">
                {comic.title}
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <User className="w-4 h-4" />
                <span>By {comic.author}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Palette className="w-4 h-4" />
                <span>Art by {comic.artist}</span>
              </div>
            </div>

            {/* Price and Physical Copy Badge */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl font-bold text-primary">
                  {formatPrice(comic.price)}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Book className="w-4 h-4" />
                  <span>{comic.pageCount} pages</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-6">
                <Package className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Physical Comic Book</span>
              </div>
              <button
                className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
            </div>

            {/* Short Description */}
            <div className="bg-muted/50 rounded-xl p-6">
              <p className="text-base leading-relaxed text-foreground">
                {comic.shortDescription}
              </p>
            </div>

            {/* Comic Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card rounded-lg border border-border p-4">
                <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wide">Publisher</div>
                <div className="text-lg font-semibold text-foreground">{comic.publisher}</div>
              </div>
              <div className="bg-card rounded-lg border border-border p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1 uppercase tracking-wide">
                  <Calendar className="w-3 h-3" />
                  Published
                </div>
                <div className="text-lg font-semibold text-foreground">
                  {new Date(comic.publicationDate).toLocaleDateString()}
                </div>
              </div>
              {comic.issueNumber && (
                <div className="bg-card rounded-lg border border-border p-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1 uppercase tracking-wide">
                    <Hash className="w-3 h-3" />
                    Issue
                  </div>
                  <div className="text-lg font-semibold text-foreground">#{comic.issueNumber}</div>
                </div>
              )}
              {comic.volumeNumber && (
                <div className="bg-card rounded-lg border border-border p-4">
                  <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wide">Volume</div>
                  <div className="text-lg font-semibold text-foreground">{comic.volumeNumber}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Specifications
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {comic.specs.map((spec) => (
              <div 
                key={spec.label} 
                className="bg-card rounded-lg border border-border p-4"
              >
                <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wide">{spec.label}</div>
                <div className="text-base font-medium text-foreground">{spec.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Full Description */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Story Description
          </h2>
          <div className="bg-card rounded-xl border border-border p-8">
            <p className="text-base leading-7 text-foreground">
              {comic.description}
            </p>
          </div>
        </div>

        {/* Related Comics Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              More {comic.genre.charAt(0).toUpperCase() + comic.genre.slice(1)} Comics
            </h2>
            <p className="text-muted-foreground">
              Discover more amazing {comic.genre} comics in our collection
            </p>
          </div>
          <div className="text-center">
            <Link 
              href={`/comics?genre=${comic.genre}`}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md"
            >
              Explore {comic.genre.charAt(0).toUpperCase() + comic.genre.slice(1)} Comics
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}