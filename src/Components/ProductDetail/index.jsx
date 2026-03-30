import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { XMarkIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/solid'
import { ShoppingCartContext } from '../../Context'
import './styles.css'

const ProductDetail = () => {
    const context = useContext(ShoppingCartContext)
    const navigate = useNavigate()

    const handleAddToCart = (event) => {
        event.stopPropagation()
        context.addToCart(context.productToShow)
        context.closeProductDetail()
    }

    const handleViewFull = () => {
        context.closeProductDetail()
        navigate(`/product/${context.productToShow.id}`)
    }

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ease-in-out z-40 ${
                    context.isProductDetailOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => context.closeProductDetail()}
            />
            <aside 
                className={`product-detail flex flex-col fixed right-0 bg-white z-50 rounded-l-2xl shadow-2xl
                    transform transition-transform duration-300 ease-in-out
                    ${context.isProductDetailOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className='flex justify-between items-center p-5 border-b border-gray-100'>
                    <h2 className='font-semibold text-lg text-gray-800'>Quick View</h2>
                    <button
                        className='p-1 hover:bg-gray-100 rounded-lg transition-colors'
                        onClick={() => context.closeProductDetail()}>
                        <XMarkIcon className='h-5 w-5 text-gray-500' />
                    </button>
                </div>
                <div className='flex-1 overflow-y-auto scrollbar-thin'>
                    <figure className='px-5 pt-3'>
                        <img
                            src={context.productToShow.images}
                            alt={context.productToShow.title}
                            className='w-full h-64 object-cover rounded-xl'/>
                    </figure>
                    <div className='flex flex-col p-5'>
                        <span className='text-sm text-primary-500 font-medium mb-1'>{context.productToShow.category?.name}</span>
                        <span className='font-semibold text-lg text-gray-800 mb-1'>{context.productToShow.title}</span>
                        <span className='font-bold text-2xl text-primary-600 mb-3'>${context.productToShow.price}</span>
                        <span className='text-sm text-gray-500 leading-relaxed'>{context.productToShow.description}</span>
                    </div>
                </div>
                <div className='px-5 py-4 border-t border-gray-100 space-y-2'>
                    <button 
                        className='btn-primary w-full py-3' 
                        onClick={handleAddToCart}>
                        Add to Cart
                    </button>
                    <button
                        className='btn-outline w-full py-2.5 flex items-center justify-center gap-2 text-sm'
                        onClick={handleViewFull}>
                        <ArrowTopRightOnSquareIcon className='h-4 w-4' />
                        View Full Details
                    </button>
                </div>
            </aside>
        </>
    )
}

export default ProductDetail