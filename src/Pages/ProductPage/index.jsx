import { useContext, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { StarIcon, ShoppingCartIcon, HeartIcon, ChevronLeftIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartOutline, StarIcon as StarOutline } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import Layout from '../../Components/Layout'
import Card from '../../Components/Card'
import { ShoppingCartContext } from '../../Context'

function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const context = useContext(ShoppingCartContext)

  const product = context.items?.find(item => item.id === Number(id))
  const isInCart = product ? context.cartProducts.some(p => p.id === product.id) : false
  const wishlisted = product ? context.isInWishlist(product.id) : false

  const meta = product ? context.getProductMeta(product) : null

  const relatedProducts = useMemo(() => {
    if (!product || !context.items) return []
    return context.items
      .filter(item => item.category?.id === product.category?.id && item.id !== product.id)
      .slice(0, 4)
  }, [product, context.items])

  // Loading state
  if (!context.items) {
    return (
      <Layout>
        <div className='w-full max-w-screen-lg px-4 animate-pulse'>
          <div className='flex flex-col md:flex-row gap-8 mt-4'>
            <div className='w-full md:w-1/2 h-96 bg-gray-200 rounded-xl' />
            <div className='flex-1 space-y-4'>
              <div className='h-8 bg-gray-200 rounded w-3/4' />
              <div className='h-4 bg-gray-200 rounded w-1/4' />
              <div className='h-6 bg-gray-200 rounded w-1/3' />
              <div className='h-20 bg-gray-200 rounded' />
              <div className='h-12 bg-gray-200 rounded w-1/2' />
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  if (!product) {
    return (
      <Layout>
        <div className='text-center py-20 text-gray-500'>
          <p className='text-xl font-medium'>Product not found</p>
          <button onClick={() => navigate('/')} className='btn-primary mt-4'>Go Home</button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className='w-full max-w-screen-lg px-4 md:px-0'>
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className='flex items-center gap-1 text-gray-500 hover:text-primary-500 transition-colors mb-4 text-sm'>
          <ChevronLeftIcon className='h-4 w-4' />
          Back
        </button>

        {/* Product detail */}
        <div className='flex flex-col md:flex-row gap-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm'>
          {/* Image */}
          <div className='w-full md:w-1/2 relative'>
            <img
              src={product.images?.[0]}
              alt={product.title}
              className='w-full h-80 md:h-[450px] object-cover rounded-xl'
              loading='lazy'
            />
            {meta.hasDiscount && (
              <span className='absolute top-4 left-4 bg-accent-500 text-white text-sm font-bold px-3 py-1.5 rounded-lg'>
                -{meta.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Info */}
          <div className='flex-1 flex flex-col'>
            <span className='text-sm text-primary-500 font-medium mb-1'>{product.category?.name}</span>
            <h1 className='text-2xl md:text-3xl font-bold text-gray-800 mb-3'>{product.title}</h1>

            {/* Rating */}
            <div className='flex items-center gap-2 mb-4'>
              <div className='flex'>
                {[1, 2, 3, 4, 5].map(star => (
                  star <= Math.round(meta.rating)
                    ? <StarIcon key={star} className='h-5 w-5 text-amber-400' />
                    : <StarOutline key={star} className='h-5 w-5 text-amber-400' />
                ))}
              </div>
              <span className='text-sm text-gray-500'>({meta.rating} / 5)</span>
            </div>

            {/* Price */}
            <div className='flex items-baseline gap-3 mb-6'>
              <span className='text-3xl font-bold text-primary-600'>${product.price}</span>
              {meta.hasDiscount && (
                <span className='text-lg text-gray-400 line-through'>${meta.originalPrice}</span>
              )}
            </div>

            {/* Description */}
            <p className='text-gray-600 leading-relaxed mb-8'>{product.description}</p>

            {/* Actions */}
            <div className='flex items-center gap-3 mt-auto'>
              <button
                onClick={() => {
                  if (!isInCart) {
                    context.addToCart(product)
                    toast.success('Added to cart')
                  }
                }}
                disabled={isInCart}
                className={`flex-1 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                  isInCart
                    ? 'bg-green-500 text-white cursor-default'
                    : 'btn-primary'
                }`}>
                <ShoppingCartIcon className='h-5 w-5' />
                {isInCart ? 'Already in Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={() => {
                  const was = wishlisted
                  context.toggleWishlist(product)
                  toast(was ? 'Removed from wishlist' : '\u2764\ufe0f Added to wishlist', {
                    icon: was ? '\ud83d\udc94' : undefined,
                  })
                }}
                className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                  wishlisted
                    ? 'border-accent-500 bg-accent-50'
                    : 'border-gray-200 hover:border-accent-300'
                }`}>
                {wishlisted
                  ? <HeartIcon className='h-6 w-6 text-accent-500' />
                  : <HeartOutline className='h-6 w-6 text-gray-400' />
                }
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className='mt-12 mb-8'>
            <h2 className='text-xl font-bold text-gray-800 mb-6'>Related Products</h2>
            <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
              {relatedProducts.map(item => (
                <Card key={item.id} data={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default ProductPage
