import { useContext } from 'react'
import { HeartIcon } from '@heroicons/react/24/solid'
import Layout from '../../Components/Layout'
import Card from '../../Components/Card'
import { ShoppingCartContext } from '../../Context'

function Wishlist() {
  const { wishlistItems } = useContext(ShoppingCartContext)

  return (
    <Layout>
      <div className='flex items-center justify-center gap-2 mb-6'>
        <HeartIcon className='h-6 w-6 text-accent-500' />
        <h1 className='font-semibold text-2xl text-gray-800'>My Wishlist</h1>
      </div>

      {wishlistItems.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-20 text-gray-400'>
          <HeartIcon className='h-16 w-16 mb-4 text-gray-200' />
          <p className='text-lg font-medium'>Your wishlist is empty</p>
          <p className='text-sm mt-1'>Browse products and tap the heart to save them here.</p>
        </div>
      ) : (
        <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full max-w-screen-lg px-4 md:px-0'>
          {wishlistItems.map(item => (
            <Card key={item.id} data={item} />
          ))}
        </div>
      )}
    </Layout>
  )
}

export default Wishlist
