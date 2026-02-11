import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { api } from '@/lib/api-client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface ProductDetailPageProps {
  params: { slug: string }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { product } = await api.getProduct(params.slug)

  if (!product) {
    notFound()
  }

  const price = parseFloat(product.price)
  const compareAtPrice = product.compareAtPrice ? parseFloat(product.compareAtPrice) : null
  const hasDiscount = compareAtPrice && compareAtPrice > price
  const discountPercent = hasDiscount 
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm">
            <ol className="flex items-center space-x-2 text-gray-600">
              <li>
                <Link href="/" className="hover:text-primary-600">Home</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/products" className="hover:text-primary-600">Products</Link>
              </li>
              <li>/</li>
              <li>
                <Link 
                  href={`/products?category=${product.category}`} 
                  className="hover:text-primary-600 capitalize"
                >
                  {product.category}
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">{product.name}</li>
            </ol>
          </nav>

          {/* Product Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div>
              <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4">
                <Image
                  src={product.images[0] || '/placeholder.png'}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {hasDiscount && (
                    <span className="badge-warning shadow-lg">
                      Save {discountPercent}%
                    </span>
                  )}
                  {product.primeEligible && (
                    <span className="badge bg-blue-600 text-white shadow-lg">
                      Prime Eligible
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.slice(0, 4).map((image, index) => (
                    <div key={index} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary-500">
                      <Image
                        src={image}
                        alt={`${product.name} - ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 25vw, 12vw"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              {/* Category */}
              <p className="text-sm text-primary-600 uppercase tracking-wide font-semibold mb-2">
                {product.category}
              </p>

              {/* Name */}
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.round(product.rating!)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-gray-600">
                    {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    ${price.toFixed(2)}
                  </span>
                  {compareAtPrice && (
                    <span className="text-xl text-gray-500 line-through">
                      ${compareAtPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                {hasDiscount && (
                  <p className="text-green-600 font-medium">
                    You save ${(compareAtPrice! - price).toFixed(2)} ({discountPercent}%)
                  </p>
                )}
              </div>

              {/* Description */}
              {product.description && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">
                    About this product
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Specifications */}
              {product.specs && Object.keys(product.specs).length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Specifications
                  </h2>
                  <dl className="grid grid-cols-1 gap-3">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex border-b border-gray-200 pb-3">
                        <dt className="font-medium text-gray-900 capitalize w-1/3">
                          {key.replace(/_/g, ' ')}
                        </dt>
                        <dd className="text-gray-700 w-2/3">
                          {Array.isArray(value) ? value.join(', ') : String(value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Stock Status */}
              <div className="mb-8">
                {product.stockStatus === 'in-stock' ? (
                  <p className="text-green-600 font-medium flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    In Stock - Ships today
                  </p>
                ) : product.stockStatus === 'low-stock' ? (
                  <p className="text-yellow-600 font-medium flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Only a few left!
                  </p>
                ) : (
                  <p className="text-red-600 font-medium flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    Out of Stock
                  </p>
                )}
              </div>

              {/* Buy with Prime Button */}
              <div className="space-y-4">
                <a
                  href={product.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center text-lg py-4 flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726-1.544.406-3.045.61-4.502.61-4.516 0-8.597-1.544-12.245-4.635-.12-.1-.18-.18-.18-.24 0-.035.016-.05.045-.05z"/>
                    <path d="M22.331 16.624c-.156-.195-.468-.117-.78.04-.312.156-.624.234-.936.234-.624 0-1.092-.273-1.404-.82-.156-.273-.234-.664-.234-1.17V9.23c0-.43.04-.742.117-1.014.078-.273.195-.508.39-.704.195-.195.43-.312.703-.39.273-.078.664-.117 1.17-.117h.703c.273 0 .468-.04.585-.117.117-.078.176-.234.176-.468v-.703c0-.273-.04-.468-.117-.586-.078-.117-.234-.176-.468-.176h-1.404c-1.014 0-1.95.156-2.808.468-.858.312-1.599.78-2.223 1.404-.624.624-1.092 1.365-1.404 2.223-.312.858-.468 1.794-.468 2.808v5.616c0 .273.04.468.117.586.078.117.234.176.468.176h.703c.273 0 .468-.04.586-.117.117-.078.176-.234.176-.468v-1.638c0-.273.04-.468.117-.586.078-.117.234-.176.468-.176h4.446c.273 0 .468.04.586.117.117.078.176.234.176.468v1.638c0 1.326-.312 2.457-.936 3.393-.624.936-1.482 1.638-2.574 2.106-1.092.468-2.34.702-3.744.702h-.117c-.273 0-.468.04-.586.117-.117.078-.176.234-.176.468v.703c0 .273.04.468.117.586.078.117.234.176.468.176h.234c1.482 0 2.847-.234 4.095-.702 1.248-.468 2.301-1.131 3.159-1.989.858-.858 1.521-1.911 1.989-3.159.468-1.248.702-2.613.702-4.095v-.234c0-.312-.078-.546-.234-.702z"/>
                  </svg>
                  Buy with Prime
                </a>

                <a
                  href={product.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full text-center text-lg py-4"
                >
                  View on Amazon
                </a>
              </div>

              {/* Features */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Fast, FREE delivery with Amazon Prime</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Easy returns within 30 days</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Secure checkout via Amazon</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
