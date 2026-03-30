import { useContext, useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCartIcon, HeartIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'
import { ShoppingCartContext } from '../../Context'

const Navbar = () => {
    const context = useContext(ShoppingCartContext)
    const navigate = useNavigate()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    const activeStyle = 'text-primary-500 font-semibold active-link'
    const navLinkBase = 'nav-link-underline hover:text-primary-500 transition-colors duration-200'

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleSignOut = (e) => {
        e.preventDefault()
        context.handleSignOut()
        navigate('/sign-in')
        setIsMenuOpen(false)
    }

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

    const cartItemCount = context.cartProducts.reduce((sum, p) => sum + (p.quantity || 1), 0)

    return (
        <nav className={`fixed z-10 top-0 w-full bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-lg' : 'shadow-sm'}`}>
            <div className='flex items-center py-4 px-4 md:px-8 max-w-7xl mx-auto'>
                {/* Left: Logo + hamburger */}
                <div className='flex items-center gap-4'>
                    <button className='md:hidden text-gray-700' onClick={toggleMenu}>
                        {isMenuOpen ? <XMarkIcon className='h-6 w-6' /> : <Bars3Icon className='h-6 w-6' />}
                    </button>
                    <NavLink to='/' className='font-bold text-2xl bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent'>
                        ElectroMart
                    </NavLink>
                    {/* Desktop categories */}
                    <ul className='hidden md:flex items-center gap-4 ml-6 text-sm font-medium text-gray-600'>
                        {[
                            { to: '/', label: 'All', cat: undefined },
                            { to: '/clothes', label: 'Clothes', cat: 'clothes' },
                            { to: '/electronics', label: 'Electronics', cat: 'electronics' },
                            { to: '/furniture', label: 'Furniture', cat: 'furniture' },
                            { to: '/toys', label: 'Toys', cat: 'toys' },
                            { to: '/others', label: 'Others', cat: 'miscellaneous' },
                        ].map(({ to, label, cat }) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    onClick={() => context.setSearchByCategory(cat)}
                                    className={({ isActive }) => `${navLinkBase} ${isActive ? activeStyle : ''}`}>
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right: User actions */}
                <div className='flex items-center gap-4 ml-auto'>
                    {context.isUserAuthenticated ? (
                        <>
                            <span className='hidden md:block text-sm text-gray-500 truncate max-w-[150px]'>
                                {context.account?.email}
                            </span>
                            <NavLink to='/my-orders' className={({ isActive }) => `hidden md:block text-sm ${navLinkBase} ${isActive ? activeStyle : 'text-gray-600'}`}>
                                My Orders
                            </NavLink>
                            <NavLink to='/my-account' className={({ isActive }) => `hidden md:block text-sm ${navLinkBase} ${isActive ? activeStyle : 'text-gray-600'}`}>
                                My Account
                            </NavLink>
                            <button onClick={handleSignOut} className='hidden md:block text-sm text-gray-600 hover:text-accent-500 transition-colors'>
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <NavLink to='/sign-in' className='btn-primary text-sm py-2 px-4'>
                            Sign In
                        </NavLink>
                    )}

                    {/* Wishlist */}
                    <NavLink to='/wishlist' className='relative group'>
                        <HeartIcon className='h-6 w-6 text-gray-600 group-hover:text-accent-500 transition-colors' />
                        {context.wishlistItems?.length > 0 && (
                            <span className='absolute -top-2 -right-2 bg-accent-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                                {context.wishlistItems.length}
                            </span>
                        )}
                    </NavLink>

                    {/* Cart */}
                    <button className='relative group cursor-pointer' onClick={() => context.openCheckoutSideMenu()}>
                        <ShoppingCartIcon className='h-6 w-6 text-gray-600 group-hover:text-primary-500 transition-colors' />
                        {cartItemCount > 0 && (
                            <span className='absolute -top-2 -right-2 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                                {cartItemCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile menu overlay */}
            {isMenuOpen && (
                <div className='fixed inset-0 bg-white z-50 md:hidden animate-fade-in'>
                    <div className='flex justify-between items-center py-4 px-4 border-b border-gray-100'>
                        <span className='font-bold text-2xl bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent'>ElectroMart</span>
                        <button onClick={toggleMenu}><XMarkIcon className='h-6 w-6 text-gray-700' /></button>
                    </div>
                    <div className='flex flex-col h-[calc(100%-65px)]'>
                        <div className='flex-1 overflow-y-auto'>
                            <ul className='flex flex-col py-4'>
                                {[
                                    { to: '/', label: 'All', cat: undefined },
                                    { to: '/clothes', label: 'Clothes', cat: 'clothes' },
                                    { to: '/electronics', label: 'Electronics', cat: 'electronics' },
                                    { to: '/furniture', label: 'Furniture', cat: 'furniture' },
                                    { to: '/toys', label: 'Toys', cat: 'toys' },
                                    { to: '/others', label: 'Others', cat: 'miscellaneous' },
                                ].map(({ to, label, cat }) => (
                                    <li key={to} className='px-4 py-3'>
                                        <NavLink
                                            to={to}
                                            onClick={() => { context.setSearchByCategory(cat); toggleMenu() }}
                                            className={({ isActive }) => `block text-lg ${isActive ? activeStyle : 'text-gray-700'}`}>
                                            {label}
                                        </NavLink>
                                    </li>
                                ))}
                                <li className='px-4 py-3 border-t border-gray-100 mt-2'>
                                    <NavLink to='/wishlist' onClick={toggleMenu} className={({ isActive }) => `block text-lg ${isActive ? activeStyle : 'text-gray-700'}`}>
                                        Wishlist
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                        {context.isUserAuthenticated && (
                            <div className='border-t border-gray-100 py-4'>
                                <ul className='flex flex-col gap-3 px-4'>
                                    <li><NavLink to='/my-orders' onClick={toggleMenu} className={({ isActive }) => `block text-lg font-semibold ${isActive ? activeStyle : 'text-gray-700'}`}>My Orders</NavLink></li>
                                    <li><NavLink to='/my-account' onClick={toggleMenu} className={({ isActive }) => `block text-lg font-semibold ${isActive ? activeStyle : 'text-gray-700'}`}>My Account</NavLink></li>
                                    <li><button onClick={handleSignOut} className='text-lg font-semibold text-accent-500 hover:text-accent-600'>Sign Out</button></li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar