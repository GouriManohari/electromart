import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { XMarkIcon, ShoppingCartIcon } from '@heroicons/react/24/solid'
import { ShoppingCartContext } from '../../Context'
import OrderCard from '../OrderCard'
import { totalPrice } from '../../utils'
import './styles.css'

const CheckoutSideMenu = () => {
  const context = useContext(ShoppingCartContext)
  const navigate = useNavigate()

  const handleDelete = (id) => {
    context.removeFromCart(id)
  }

  const handleQuantityChange = (id, delta) => {
    context.updateCartQuantity(id, delta)
  }

  const handleViewCart = () => {
    context.closeCheckoutSideMenu()
    navigate('/cart-summary')
  }

  const total = totalPrice(context.cartProducts)

  return (
    <>
        <div
            className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ease-in-out z-40 ${
                context.isCheckoutSideMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => context.closeCheckoutSideMenu()}
        />
        <aside
            className={`checkout-side-menu flex flex-col fixed right-0 bg-white z-50
                w-full sm:w-[380px] h-[calc(100vh-65px)] top-[65px]
                transform transition-transform duration-300 ease-in-out rounded-l-2xl shadow-2xl
                ${context.isCheckoutSideMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className='flex justify-between items-center p-5 border-b border-gray-100'>
                <h2 className='font-semibold text-lg text-gray-800'>Shopping Cart</h2>
                <button
                    className='p-1 hover:bg-gray-100 rounded-lg transition-colors'
                    onClick={() => context.closeCheckoutSideMenu()}>
                    <XMarkIcon className='h-5 w-5 text-gray-500' />
                </button>
            </div>

            {context.cartProducts.length === 0 ? (
                <div className='flex-1 flex flex-col items-center justify-center text-gray-400'>
                    <ShoppingCartIcon className='h-16 w-16 mb-3 text-gray-200' />
                    <p className='font-medium'>Your cart is empty</p>
                    <p className='text-sm mt-1'>Add some products to get started.</p>
                </div>
            ) : (
                <>
                    <div className='flex-1 overflow-y-auto px-5 py-3 scrollbar-thin'>
                        {context.cartProducts.map(product => (
                            <OrderCard
                                key={product.id}
                                id={product.id}
                                title={product.title}
                                imageUrl={product.images}
                                price={product.price}
                                quantity={product.quantity}
                                handleDelete={handleDelete}
                                handleQuantityChange={handleQuantityChange}
                            />
                        ))}
                    </div>
                    <div className='px-5 py-4 border-t border-gray-100'>
                        <p className='flex justify-between items-center mb-3'>
                            <span className='text-gray-500'>Total</span>
                            <span className='font-bold text-2xl text-gray-800'>${total.toFixed(2)}</span>
                        </p>
                        <button
                            className='btn-primary w-full py-3'
                            onClick={handleViewCart}>
                            View Cart & Checkout
                        </button>
                    </div>
                </>
            )}
        </aside>
    </>
  )
}

export default CheckoutSideMenu