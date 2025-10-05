"use client";

import Link from "next/link";
import ComicCard from "@/components/ComicCard";
import { comics, getFeaturedComics } from "@/lib/data/comics";
import { BookOpen, ArrowRight, Package, Truck, Shield, Star } from "lucide-react";

export default function HomePage() {
  const featured = getFeaturedComics(6);
  const genres = [
    { name: "Superhero", count: comics.filter(c => c.genre === 'superhero').length, href: "/comics?genre=superhero" },
    { name: "Manga", count: comics.filter(c => c.genre === 'manga').length, href: "/comics?genre=manga" },
    { name: "Fantasy", count: comics.filter(c => c.genre === 'fantasy').length, href: "/comics?genre=fantasy" },
    { name: "Horror", count: comics.filter(c => c.genre === 'horror').length, href: "/comics?genre=horror" },
    { name: "Sci-Fi", count: comics.filter(c => c.genre === 'sci-fi').length, href: "/comics?genre=sci-fi" },
    { name: "Adventure", count: comics.filter(c => c.genre === 'adventure').length, href: "/comics?genre=adventure" }
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background to-muted/20 py-20 lg:py-32">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Package className="w-4 h-4" />
              Physical Comic Books
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Premium Physical Comics
              <span className="block text-gradient">
                Delivered to Your Door
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover and collect premium physical comic books from top publishers. 
              High-quality prints, fast delivery, and authentic collectibles.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/comics" 
                className="btn-primary text-lg px-8 py-4"
              >
                <BookOpen className="w-5 h-5" />
                Browse Comics
              </Link>
              <Link 
                href="#featured" 
                className="btn-secondary text-lg px-8 py-4"
              >
                View Featured
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">High-quality physical comic books from verified publishers</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Free shipping on orders over $50, delivered safely to your door</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Authentic Comics</h3>
              <p className="text-muted-foreground">100% authentic comics with certificate of authenticity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Comics */}
      <section id="featured" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Editor's Choice
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Featured Comics
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked premium comics from our collection of bestsellers and classics
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featured.map((comic) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
          
          <div className="text-center">
            <Link 
              href="/comics" 
              className="btn-primary"
            >
              <BookOpen className="w-5 h-5" />
              View All Comics
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-card/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Browse by Genre
            </h2>
            <p className="text-lg text-muted-foreground">
              Find comics that match your interests
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {genres.map((genre) => (
              <Link 
                key={genre.name}
                href={genre.href}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {genre.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {genre.count} comics
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-foreground mb-2">{comics.length}+</div>
              <div className="text-sm text-muted-foreground">Comics Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-foreground mb-2">10K+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-foreground mb-2">4.8</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-foreground mb-2">99%</div>
              <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}