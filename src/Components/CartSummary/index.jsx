import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon, ShoppingCartIcon } from '@heroicons/react/24/solid'
import { ShoppingCartContext } from '../../Context'
import OrderCard from '../OrderCard'
import { totalPrice } from '../../utils'
import Layout from '../Layout'

const CartSummary = () => {
  const context = useContext(ShoppingCartContext)
  const navigate = useNavigate()

  const handleCheckout = () => {
    const orderToAdd = {
      date: new Date().toLocaleDateString(),
      products: context.cartProducts,
      totalProducts: context.cartProducts.reduce((sum, p) => sum + (p.quantity || 1), 0),
      totalPrice: totalPrice(context.cartProducts)
    }
    
    context.setOrder([...context.order, orderToAdd])
    context.setCartProducts([])
    context.setSearchByTitle(null)
    navigate('/my-orders/last')
  }

  const handleDelete = (id) => context.removeFromCart(id)
  const handleQuantityChange = (id, delta) => context.updateCartQuantity(id, delta)
  const total = totalPrice(context.cartProducts)

  return (
    <Layout>
      <div className='w-full max-w-2xl px-4'>
        <div className='flex items-center gap-3 mb-6'>
          <button onClick={() => navigate(-1)}>
            <ChevronLeftIcon className='h-5 w-5 text-gray-500 hover:text-primary-500 transition-colors' />
          </button>
          <h1 className='text-2xl font-bold text-gray-800'>Cart Summary</h1>
        </div>

        {context.cartProducts.length === 0 ? (
          <div className='flex flex-col items-center justify-center py-20 text-gray-400'>
            <ShoppingCartIcon className='h-16 w-16 mb-3 text-gray-200' />
            <p className='font-medium text-lg'>Your cart is empty</p>
            <button onClick={() => navigate('/')} className='btn-primary mt-4'>Continue Shopping</button>
          </div>
        ) : (
          <div className='bg-white rounded-2xl border border-gray-100 shadow-sm'>
            <div className='divide-y divide-gray-50 p-4'>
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
            <div className='border-t border-gray-100 p-5'>
              <div className='flex justify-between items-center mb-1'>
                <span className='text-gray-500'>Items</span>
                <span className='font-medium'>{context.cartProducts.reduce((s, p) => s + (p.quantity || 1), 0)}</span>
              </div>
              <div className='flex justify-between items-center mb-4'>
                <span className='text-gray-800 font-semibold text-lg'>Total</span>
                <span className='font-bold text-2xl text-primary-600'>${total.toFixed(2)}</span>
              </div>
              {context.isUserAuthenticated ? (
                <button className='btn-primary w-full py-3' onClick={handleCheckout}>
                  Checkout
                </button>
              ) : (
                <div className='space-y-2'>
                  <button className='btn-primary w-full py-3' onClick={() => navigate('/sign-in')}>Sign In to Checkout</button>
                  <button className='btn-outline w-full py-3' onClick={() => navigate('/sign-up')}>Create Account</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default CartSummary