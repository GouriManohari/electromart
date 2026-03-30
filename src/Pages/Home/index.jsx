import { useContext, useState, useEffect } from 'react'
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon, XMarkIcon, StarIcon } from '@heroicons/react/24/solid'
import Layout from '../../Components/Layout'
import Card from '../../Components/Card'
import ProductDetail from '../../Components/ProductDetail'
import Pagination from '../../Components/Pagination'
import { ShoppingCartContext } from '../../Context'

const CardSkeleton = () => (
  <div className='bg-white w-full max-w-[280px] mx-auto rounded-xl overflow-hidden border border-gray-100 animate-pulse'>
    <div className='w-full h-52 bg-gray-200' />
    <div className='p-3 space-y-2'>
      <div className='h-4 bg-gray-200 rounded w-3/4' />
      <div className='h-3 bg-gray-200 rounded w-1/2' />
      <div className='h-5 bg-gray-200 rounded w-1/3' />
    </div>
  </div>
)

const FilterPanel = ({ isOpen, onClose }) => {
  const context = useContext(ShoppingCartContext)

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className='fixed inset-0 bg-black/40 z-30 lg:hidden' onClick={onClose} />
      )}
      <aside className={`
        fixed lg:static top-0 left-0 h-full lg:h-auto z-40 lg:z-auto
        w-72 lg:w-64 bg-white lg:bg-white/60 lg:backdrop-blur-sm p-5 border-r lg:border border-gray-200 lg:rounded-xl
        transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto scrollbar-thin lg:sticky lg:top-20 lg:self-start
      `}>
        <div className='flex items-center justify-between mb-5'>
          <h3 className='font-semibold text-gray-800 text-lg'>Filters</h3>
          <button className='lg:hidden' onClick={onClose}>
            <XMarkIcon className='h-5 w-5 text-gray-500' />
          </button>
        </div>

        {/* Price Range */}
        <div className='mb-6'>
          <label className='block text-sm font-medium text-gray-600 mb-2'>
            Price Range: ${context.priceRange[0]} – ${context.priceRange[1]}
          </label>
          <input
            type='range'
            min='0'
            max='1000'
            step='10'
            value={context.priceRange[1]}
            onChange={(e) => context.setPriceRange([context.priceRange[0], Number(e.target.value)])}
            className='w-full slider-modern'
          />
          <div className='flex gap-2 mt-2'>
            <input
              type='number'
              min='0'
              value={context.priceRange[0]}
              onChange={(e) => context.setPriceRange([Number(e.target.value), context.priceRange[1]])}
              className='w-1/2 border border-gray-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-primary-300'
              placeholder='Min'
            />
            <input
              type='number'
              min='0'
              value={context.priceRange[1]}
              onChange={(e) => context.setPriceRange([context.priceRange[0], Number(e.target.value)])}
              className='w-1/2 border border-gray-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-primary-300'
              placeholder='Max'
            />
          </div>
        </div>

        {/* Rating Filter */}
        <div className='mb-6'>
          <label className='block text-sm font-medium text-gray-600 mb-2'>Minimum Rating</label>
          <div className='flex flex-col gap-1'>
            {[4, 3, 2, 1, 0].map(r => (
              <button
                key={r}
                onClick={() => context.setRatingFilter(r)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  context.ratingFilter === r ? 'bg-primary-50 text-primary-600 font-medium' : 'hover:bg-gray-50 text-gray-600'
                }`}>
                {r === 0 ? 'All' : (
                  <>
                    {[...Array(r)].map((_, i) => <StarIcon key={i} className='h-4 w-4 text-amber-400' />)}
                    <span>& up</span>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-600 mb-2'>Sort By</label>
          <select
            value={context.sortOrder}
            onChange={(e) => context.setSortOrder(e.target.value)}
            className='w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary-300'>
            <option value='default'>Default</option>
            <option value='price-asc'>Price: Low to High</option>
            <option value='price-desc'>Price: High to Low</option>
          </select>
        </div>

        {/* Reset */}
        <button
          onClick={() => {
            context.setPriceRange([0, 1000])
            context.setRatingFilter(0)
            context.setSortOrder('default')
          }}
          className='w-full text-sm text-primary-500 hover:text-primary-600 font-medium py-2 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors'>
          Reset Filters
        </button>
      </aside>
    </>
  )
}

const ITEMS_PER_PAGE = 12

function Home() {
  const context = useContext(ShoppingCartContext)
  const [showFilters, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [context.searchByTitle, context.searchByCategory, context.priceRange, context.ratingFilter, context.sortOrder])

  const totalItems = context.filteredItems?.length || 0
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE)
  const paginatedItems = context.filteredItems?.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderView = () => {
    if (!context.items) {
      return Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
        <CardSkeleton key={index} />
      ))
    }

    if (paginatedItems?.length > 0) {
      return paginatedItems.map(item => (
        <Card key={item.id} data={item} />
      ))
    }

    return (
      <div className='col-span-full text-center py-12 text-gray-400'>
        <p className='text-lg font-medium'>No products found</p>
        <p className='text-sm mt-1'>Try adjusting your search or filters.</p>
      </div>
    )
  }

  return (
    <Layout>
      {/* Header */}
      <div className='w-full max-w-[1400px] px-4 md:px-6 mb-6'>
        <h1 className='text-2xl font-bold text-gray-800 mb-4'>Featured Products</h1>
        <div className='flex items-center gap-3'>
          <div className='relative flex-1 max-w-md'>
            <MagnifyingGlassIcon className='absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400' />
            <input
              type='text'
              placeholder='Search products...'
              className='w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-shadow text-sm'
              onChange={(e) => context.setSearchByTitle(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className='lg:hidden flex items-center gap-1.5 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors'>
            <AdjustmentsHorizontalIcon className='h-5 w-5' />
            Filters
          </button>
          {/* Desktop sort quick-access */}
          <select
            value={context.sortOrder}
            onChange={(e) => context.setSortOrder(e.target.value)}
            className='hidden md:block border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-300'>
            <option value='default'>Sort: Default</option>
            <option value='price-asc'>Price: Low → High</option>
            <option value='price-desc'>Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* Main content with sidebar */}
      <div className='flex gap-6 w-full max-w-[1400px] px-4 md:px-6'>
        <FilterPanel isOpen={showFilters} onClose={() => setShowFilters(false)} />
        <div className='flex-1'>
          <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            {renderView()}
          </div>
          {context.items && totalPages > 1 && (
            <div className='flex items-center justify-between mt-6'>
              <p className='text-sm text-gray-500'>
                Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, totalItems)} of {totalItems} products
              </p>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          )}
        </div>
      </div>

      <ProductDetail />
    </Layout>
  )
}

export default Home