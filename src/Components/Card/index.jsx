import { useContext, useState } from 'react'
import { ShoppingCartIcon, CheckIcon, HeartIcon, StarIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartOutline, StarIcon as StarOutline } from '@heroicons/react/24/outline'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ShoppingCartContext } from '../../Context'

const RatingStars = ({ rating }) => {
    return (
        <div className='flex items-center gap-0.5'>
            {[1, 2, 3, 4, 5].map(star => (
                star <= Math.round(rating)
                    ? <StarIcon key={star} className='h-3.5 w-3.5 text-amber-400' />
                    : <StarOutline key={star} className='h-3.5 w-3.5 text-amber-400' />
            ))}
            <span className='text-xs text-gray-500 ml-1'>({rating})</span>
        </div>
    )
}

const Card = ({ data }) => {
    const context = useContext(ShoppingCartContext)
    const navigate = useNavigate()
    const { rating, hasDiscount, discountPercent, originalPrice } = context.getProductMeta(data)
    const isInCart = context.cartProducts.some(product => product.id === data.id)
    const wishlisted = context.isInWishlist(data.id)
    const [heartAnimate, setHeartAnimate] = useState(false)

    const handleClick = () => navigate(`/product/${data.id}`)

    const handleAddToCart = (e) => {
        e.stopPropagation()
        if (!isInCart) {
            context.addToCart(data)
            toast.success('Added to cart')
        }
    }

    const handleToggleWishlist = (e) => {
        e.stopPropagation()
        const wasWishlisted = wishlisted
        context.toggleWishlist(data)
        setHeartAnimate(true)
        setTimeout(() => setHeartAnimate(false), 350)
        toast(wasWishlisted ? 'Removed from wishlist' : '❤️ Added to wishlist', {
            icon: wasWishlisted ? '💔' : undefined,
        })
    }

    return (
        <div
            className='group bg-white cursor-pointer w-full max-w-[280px] mx-auto rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-primary-100 transition-all duration-300 animate-fade-in'
            onClick={handleClick}>
            {/* Image container */}
            <figure className='relative w-full h-52 overflow-hidden bg-gray-50'>
                <img
                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                    src={data.images?.[0]}
                    alt={data.title}
                    loading='lazy'
                />
                {/* Discount badge */}
                {hasDiscount && (
                    <span className='absolute top-3 left-3 bg-red-600 text-white text-xs font-extrabold px-2.5 py-1 rounded-md shadow-md ring-1 ring-red-700/20'>
                        -{discountPercent}%
                    </span>
                )}
                {/* Category pill badge */}
                <span className='absolute bottom-3 left-3 bg-white/80 backdrop-blur-sm rounded-full text-gray-700 text-xs font-medium px-3 py-1'>
                    {data.category?.name}
                </span>
                {/* Wishlist heart */}
                <button
                    className={`absolute top-3 right-3 p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-all duration-200 ${heartAnimate ? 'animate-heart-bounce' : ''}`}
                    onClick={handleToggleWishlist}>
                    {wishlisted
                        ? <HeartIcon className='h-5 w-5 text-accent-500' />
                        : <HeartOutline className='h-5 w-5 text-gray-500 hover:text-accent-400' />
                    }
                </button>
                {/* Add to cart overlay on hover */}
                <div className='absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-3'>
                    <button
                        className={`w-full py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                            isInCart
                                ? 'bg-green-500 text-white cursor-default'
                                : 'bg-primary-500 hover:bg-primary-600 text-white'
                        }`}
                        onClick={handleAddToCart}
                        disabled={isInCart}>
                        {isInCart ? (
                            <span className='flex items-center justify-center gap-1'>
                                <CheckIcon className='h-4 w-4' /> In Cart
                            </span>
                        ) : (
                            <span className='flex items-center justify-center gap-1'>
                                <ShoppingCartIcon className='h-4 w-4' /> Add to Cart
                            </span>
                        )}
                    </button>
                </div>
            </figure>
            {/* Info */}
            <div className='p-3'>
                <p className='text-sm text-gray-700 font-medium truncate mb-1'>{data.title}</p>
                <RatingStars rating={rating} />
                <div className='flex items-center gap-2 mt-2'>
                    <span className='text-lg font-bold text-primary-600'>${data.price}</span>
                    {hasDiscount && (
                        <span className='text-sm text-gray-400 line-through'>${originalPrice}</span>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Card
