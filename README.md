# UG Comics Store 📚

A modern, responsive e-commerce platform for physical comic book sales in Uganda, built with Next.js 15.3.5 and featuring a sleek navy blue design theme.

## 🚀 Features

### Modern E-Commerce Experience
- **Professional Design**: Clean, modern navy blue theme with excellent contrast
- **Responsive Layout**: Mobile-first design that adapts beautifully to all screen sizes
- **Custom Comic Covers**: Hand-crafted SVG comic book covers for optimal performance
- **Multi-Step Mobile Checkout**: Intuitive checkout flow that adapts to device size

### User Experience
- **Genre-Based Browsing**: Easy navigation through superhero, manga, fantasy, horror, sci-fi, adventure, and romance comics
- **Detailed Comic Pages**: Comprehensive information including author, artist, publisher, and specifications
- **Smart Shopping Cart**: Persistent cart with quantity management and price calculations
- **Mobile-Optimized Checkout**: Step-by-step checkout on mobile, streamlined single-page on desktop

### Technical Excellence
- **Next.js 15.3.5**: Latest Next.js with Turbopack for lightning-fast development
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **SVG Graphics**: Scalable, optimized comic book cover images
- **Vercel Ready**: Optimized configuration for seamless deployment

## 🎨 Design Highlights

- **Professional Aesthetic**: Removed all emojis and comic-style elements for a clean, business-focused design
- **Navy Blue Theme**: Sophisticated matte navy colors with light text for excellent readability
- **Responsive Typography**: Perfect text scaling across all devices
- **Hidden Add-to-Cart on Listings**: Clean product grids with add-to-cart buttons appearing only on individual comic pages
- **Modern Navigation**: Streamlined header with shopping cart integration

## 📱 Mobile Experience

### Adaptive Checkout Flow
- **Mobile (< 768px)**: Multi-step checkout with progress indicators
  - Step 1: Shipping Information
  - Step 2: Payment Method  
  - Step 3: Order Summary
- **Desktop (≥ 768px)**: Single-page checkout for faster completion

### Responsive Features
- **Touch-Friendly Interface**: Properly sized buttons and touch targets
- **Optimized Images**: SVG graphics that scale perfectly on high-DPI displays
- **Fast Loading**: Optimized assets and code splitting for mobile networks

## 🛍️ Comic Collection

The store features a diverse collection of comics across multiple genres:

- **Superhero**: Amazing Spider-Man series
- **Manga**: Dragon Ball Super adventures  
- **Fantasy**: Mystic Realm guardians
- **Horror**: Midnight Shadows tales
- **Sci-Fi**: Cosmic Voyager space odyssey
- **Adventure**: Treasure Hunters expeditions
- **Romance**: Romance Hearts love stories

Each comic includes detailed information, custom cover art, and pricing in Ugandan Shillings (UGX).

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/ugreaders.git
   cd ugreaders
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📦 Deployment

The application is fully optimized for Vercel deployment. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy
```bash
npm i -g vercel
vercel login
vercel
```

## 🛠️ Development

### Project Structure
```
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # Reusable React components
│   ├── lib/                 # Utilities and data
│   └── types/               # TypeScript type definitions
├── public/
│   └── images/comics/       # Custom SVG comic covers
├── .env.example             # Environment variables template
├── vercel.json              # Vercel deployment configuration
└── DEPLOYMENT.md            # Detailed deployment guide
```

### Key Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

### Custom SVG Comics
All comic book covers are custom-created SVG files located in `public/images/comics/`. These provide:
- Perfect scaling on all devices
- Fast loading times
- Consistent branding
- Professional appearance

## 🎯 Future Enhancements

- **Payment Integration**: Stripe payment processing
- **User Authentication**: Customer accounts and order history
- **Inventory Management**: Stock tracking and availability
- **Order Management**: Admin panel for order processing
- **Email Notifications**: Order confirmations and shipping updates
- **SEO Optimization**: Enhanced meta tags and structured data
- **Analytics Integration**: Google Analytics and conversion tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing React framework
- **Vercel** - For the deployment platform and hosting
- **Tailwind CSS** - For the utility-first CSS framework
- **Comic Book Community** - For inspiration and feedback

---

**UG Comics Store** - Bringing the best physical comics to Uganda with modern e-commerce excellence. 🚀