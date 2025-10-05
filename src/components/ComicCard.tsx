"use client";

import Link from "next/link";
import { Comic } from "@/lib/data/comics";
import { formatPrice } from "@/lib/data/comics";
import { Star, Clock } from "lucide-react";

export default function ComicCard({ comic }: { comic: Comic }) {
  const img0 = comic.coverImages?.[0] || "";
  const isDirectImage = /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(img0);
  
  // Clean genre colors without emojis
  const genreStyles = {
    superhero: { bg: "bg-blue-500/10", color: "text-blue-500", border: "border-blue-500/20" },
    manga: { bg: "bg-pink-500/10", color: "text-pink-500", border: "border-pink-500/20" },
    fantasy: { bg: "bg-emerald-500/10", color: "text-emerald-500", border: "border-emerald-500/20" },
    horror: { bg: "bg-red-500/10", color: "text-red-500", border: "border-red-500/20" },
    "sci-fi": { bg: "bg-indigo-500/10", color: "text-indigo-500", border: "border-indigo-500/20" },
    adventure: { bg: "bg-orange-500/10", color: "text-orange-500", border: "border-orange-500/20" },
    romance: { bg: "bg-rose-500/10", color: "text-rose-500", border: "border-rose-500/20" }
  };
  
  const style = genreStyles[comic.genre] || genreStyles.adventure;
  
  return (
    <Link href={`/comics/${comic.slug}`} className="group block h-full">
      <div className="bg-card border border-border rounded-lg overflow-hidden h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:border-primary/30">
        {/* Comic Cover */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted/30">
          {isDirectImage ? (
            <img
              src={img0}
              alt={comic.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-muted/50">
              <div className="text-center text-muted-foreground">
                <div className="text-sm font-medium">Cover Preview</div>
              </div>
            </div>
          )}
          
          {/* Genre Badge */}
          <div className={`absolute top-3 left-3 ${style.bg} ${style.border} border rounded-full px-3 py-1`}>
            <span className={`text-xs font-medium ${style.color} capitalize`}>
              {comic.genre}
            </span>
          </div>
          
          {/* Rating Badge */}
          {comic.rating && (
            <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-2 py-1 border border-border">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                <span className="text-xs font-medium text-foreground">{comic.rating}</span>
              </div>
            </div>
          )}
          
          {/* Issue Number */}
          {comic.issueNumber && (
            <div className="absolute bottom-3 right-3 bg-primary rounded-md px-2 py-1">
              <span className="text-xs font-medium text-primary-foreground">#{comic.issueNumber}</span>
            </div>
          )}
        </div>
        
        {/* Comic Info */}
        <div className="p-4 flex-1 flex flex-col">
          <div className="mb-3">
            <h3 className="font-semibold text-lg leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
              {comic.title}
            </h3>
            <div className="text-sm text-muted-foreground mb-1">
              by {comic.author}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>{comic.pageCount} pages</span>
              <span className="text-border">•</span>
              <span>Physical Comic</span>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
            {comic.shortDescription}
          </p>
          
          {/* Price */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="text-xl font-bold text-primary">
              {formatPrice(comic.price)}
            </div>
            
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3 h-3 ${
                    i < Math.floor(comic.rating) 
                      ? 'fill-yellow-500 text-yellow-500' 
                      : 'fill-muted text-muted'
                  }`} 
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">({comic.rating})</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}