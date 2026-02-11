# Ohlalas Hub - Frontend Website

E-commerce frontend for Ohlalas wellness and fitness products. Built with Next.js 15, React 19, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local to set API URLs
# NEXT_PUBLIC_API_URL=http://localhost:4000
# NEXT_PUBLIC_CHAT_API_URL=http://localhost:3001

# Start development server
npm run dev
```

Server will start on **http://localhost:3000**

## 📋 Prerequisites

- Node.js 20+
- ohlalas-api running on port 4000
- aura-ai-bridge running on port 3001 (for chat)

## 🔧 Environment Variables

Create `.env.local` file with:

```env
# API URLs
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_CHAT_API_URL=http://localhost:3001

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Ohlalas

# Feature Flags
NEXT_PUBLIC_ENABLE_CHAT=true
NEXT_PUBLIC_ENABLE_EMAIL_CAPTURE=true
```

## 📦 Scripts

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Build for production
npm start            # Run production build
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
```

## 📄 Pages

### Homepage (`/`)
- Hero section with CTA
- Category cards (Yoga, Fitness, Meditation)
- Featured products grid
- Features section (Prime shipping, quality, AI assistant)

### Products Listing (`/products`)
- Grid view of all products
- Category filtering
- Product cards with images, ratings, prices
- Empty state if no products

### Product Detail (`/products/[slug]`)
- Large product images
- Product specifications
- Ratings and reviews
- "Buy with Prime" button
- Amazon link
- Stock status
- Features list

## 🎨 Components

### Layout Components
- **Header** - Navigation with logo, category links, mobile menu
- **Footer** - Brand info, links, social media

### Product Components
- **ProductCard** - Reusable product card with image, name, price, rating
- Shows Prime badge, discount badge, stock status
- Hover effects and animations

## 📡 API Integration

### API Client (`lib/api-client.ts`)

```typescript
import { api } from '@/lib/api-client'

// Get all products
const { products, count } = await api.getProducts()

// Get products by category
const { products } = await api.getProducts('yoga')

// Get single product
const { product } = await api.getProduct('hot-yoga-elite-mat')

// Search products
const { products } = await api.searchProducts('yoga mat')

// Capture email
const { discountCode } = await api.captureEmail('user@example.com', 15)

// Send chat message
const response = await api.sendChatMessage('Show me yoga mats', sessionId, visitorId)
```

### Product Interface

```typescript
interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  price: string
  compareAtPrice: string | null
  asin: string
  amazonUrl: string
  primeEligible: boolean
  category: string
  specs: any
  images: string[]
  rating: number | null
  reviewCount: number | null
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock'
}
```

## 🎨 Styling

### Tailwind CSS

**Color Palette:**
- Primary: Blue (`primary-*`)
- Secondary: Purple (`secondary-*`)
- Success: Green
- Warning: Yellow

**Utility Classes:**
```css
.btn-primary      /* Primary button */
.btn-secondary    /* Secondary button */
.card             /* Card container */
.product-card     /* Product card with hover */
.input            /* Form input */
.badge            /* Status badge */
```

### Custom Styles

Located in `app/globals.css`:
- Base styles
- Component classes
- Loading spinner
- Focus visible for accessibility

## 📱 Responsive Design

- **Mobile First:** Base styles for mobile
- **Breakpoints:**
  - `sm:` 640px (tablets)
  - `md:` 768px (small laptops)
  - `lg:` 1024px (desktops)
  - `xl:` 1280px (large screens)

## 🔍 SEO

**Metadata** in `layout.tsx`:
- Title: "Ohlalas - Premium Yoga & Fitness Products"
- Description
- Keywords

**Image Optimization:**
- Next.js Image component
- Automatic WebP conversion
- Lazy loading
- Responsive sizes

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables (Production)

```env
NEXT_PUBLIC_API_URL=https://api.ohlalas.com
NEXT_PUBLIC_CHAT_API_URL=https://chat.ohlalas.com
NEXT_PUBLIC_SITE_URL=https://ohlalas.com
```

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

## 🧪 Testing

### Test Locally

1. **Start backend services:**
   ```bash
   # In APP/ directory
   docker-compose up -d
   cd ohlalas-api && npm run dev
   cd ../aura-ai-bridge && npm run dev
   ```

2. **Start frontend:**
   ```bash
   cd ohlalas-hub
   npm run dev
   ```

3. **Test pages:**
   - Homepage: http://localhost:3000
   - Products: http://localhost:3000/products
   - Category: http://localhost:3000/products?category=yoga
   - Product Detail: http://localhost:3000/products/hot-yoga-elite-mat

### Check API Connection

```bash
# Test from browser console
fetch('http://localhost:4000/api/products')
  .then(r => r.json())
  .then(console.log)
```

## 🐛 Troubleshooting

### No Products Showing

**Problem:** Homepage or products page is empty

**Solutions:**
1. Check ohlalas-api is running:
   ```bash
   curl http://localhost:4000/health
   ```

2. Check database has products:
   ```bash
   curl http://localhost:4000/api/products
   ```

3. If no products, seed database:
   ```bash
   cd ohlalas-api
   npm run db:seed
   ```

### Images Not Loading

**Problem:** Product images don't display

**Solutions:**
1. Check `next.config.js` allows Unsplash:
   ```javascript
   images: {
     remotePatterns: [
       {
         protocol: 'https',
         hostname: 'images.unsplash.com',
       },
     ],
   }
   ```

2. Verify image URLs in database

### API Connection Failed

**Problem:** `Failed to fetch products`

**Solutions:**
1. Check API URL in `.env.local`
2. Verify CORS is enabled in ohlalas-api
3. Check network tab in browser DevTools

### Build Errors

**Problem:** TypeScript or build errors

**Solutions:**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check TypeScript
npm run typecheck
```

## 📁 Project Structure

```
ohlalas-hub/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Homepage
│   │   ├── globals.css          # Global styles
│   │   └── products/
│   │       ├── page.tsx         # Products listing
│   │       └── [slug]/
│   │           └── page.tsx     # Product detail
│   ├── components/
│   │   ├── Header.tsx           # Navigation header
│   │   ├── Footer.tsx           # Site footer
│   │   └── ProductCard.tsx      # Product card component
│   └── lib/
│       └── api-client.ts        # API client
├── public/                      # Static assets
├── .env.example
├── .env.local                   # Your local env (gitignored)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## 🎯 Next Steps

After basic setup:

1. **Add Aura-Chat component** (AI shopping assistant)
2. **Implement email capture** flow
3. **Add search functionality**
4. **Shopping cart** (if internal checkout)
5. **User authentication** (optional)

## 🔗 Related Services

- **ohlalas-api** (Port 4000) - Main backend
- **aura-ai-bridge** (Port 3001) - AI chat backend
- **Aura-Chat** - Chat component library

## 📚 Documentation

- [Next.js 15 Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Main Setup Guide](../DEVELOPMENT_SETUP.md)

## 🆘 Support

See main **DEVELOPMENT_SETUP.md** in APP/ directory for complete setup guide.
