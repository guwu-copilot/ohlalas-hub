import { api } from '@/lib/api-client'
import ProductCard from '@/components/ProductCard'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface ProductsPageProps {
  searchParams: { category?: string }
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = searchParams
  const { products, count } = await api.getProducts(category)

  const categoryTitle = category 
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'All Products'

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {categoryTitle}
            </h1>
            <p className="text-gray-600">
              {count} {count === 1 ? 'product' : 'products'} available
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-3">
            <CategoryButton href="/products" active={!category}>
              All
            </CategoryButton>
            <CategoryButton href="/products?category=yoga" active={category === 'yoga'}>
              Yoga
            </CategoryButton>
            <CategoryButton href="/products?category=fitness" active={category === 'fitness'}>
              Fitness
            </CategoryButton>
            <CategoryButton href="/products?category=meditation" active={category === 'meditation'}>
              Meditation
            </CategoryButton>
            <CategoryButton href="/products?category=accessories" active={category === 'accessories'}>
              Accessories
            </CategoryButton>
          </div>

          {/* Products Grid */}
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No products found
              </h3>
              <p className="text-gray-600 mb-6">
                {category 
                  ? `No products in the ${category} category yet.`
                  : 'No products available yet.'
                }
              </p>
              <p className="text-sm text-gray-500">
                Make sure ohlalas-api is running and the database is seeded.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

function CategoryButton({ 
  href, 
  active, 
  children 
}: { 
  href: string
  active: boolean
  children: React.ReactNode 
}) {
  const baseClasses = "px-6 py-2 rounded-full font-medium transition-all duration-200"
  const activeClasses = active 
    ? "bg-primary-600 text-white shadow-md"
    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
    
  return (
    <a href={href} className={`${baseClasses} ${activeClasses}`}>
      {children}
    </a>
  )
}
