import { createContext, useState, useEffect, useMemo, useCallback } from 'react'

export const ShoppingCartContext = createContext()

// localStorage helpers
const getStoredJSON = (key, fallback) => {
    try {
        const stored = localStorage.getItem(key)
        return stored ? JSON.parse(stored) : fallback
    } catch { return fallback }
}

export const ShoppingCartProvider = ({children}) => {
    // Cart State — now with quantity support, persisted in localStorage
    const [cartProducts, setCartProducts] = useState(() => getStoredJSON('cart', []))
    const [order, setOrder] = useState([])

    // Wishlist State — persisted in localStorage
    const [wishlistItems, setWishlistItems] = useState(() => getStoredJSON('wishlist', []))

    // UI State
    const [isProductDetailOpen, setIsProductDetailOpen] = useState(false)
    const [isCheckoutSideMenuOpen, setIsCheckoutSideMenuOpen] = useState(false)
    const [productToShow, setProductToShow] = useState({})
    const [isLoading, setIsLoading] = useState(true)

    // Products State
    const [items, setItems] = useState(null)
    const [filteredItems, setFilteredItems] = useState(null)
    const [searchByTitle, setSearchByTitle] = useState(null)
    const [searchByCategory, setSearchByCategory] = useState(null)

    // Advanced filter state
    const [priceRange, setPriceRange] = useState([0, 1000])
    const [ratingFilter, setRatingFilter] = useState(0)
    const [sortOrder, setSortOrder] = useState('default') // 'default' | 'price-asc' | 'price-desc'

    // User State
    const [account, setAccount] = useState(null)
    const [isUserAuthenticated, setIsUserAuthenticated] = useState(false)

    // UI Actions
    const openProductDetail = () => setIsProductDetailOpen(true)
    const closeProductDetail = () => setIsProductDetailOpen(false)
    const openCheckoutSideMenu = () => setIsCheckoutSideMenuOpen(true)
    const closeCheckoutSideMenu = () => setIsCheckoutSideMenuOpen(false)

    // Persist cart to localStorage
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartProducts))
    }, [cartProducts])

    // Persist wishlist to localStorage
    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlistItems))
    }, [wishlistItems])

    // Initialize user session
    useEffect(() => {
        const loadUserSession = () => {
            const savedAccount = localStorage.getItem('account')
            const savedIsAuth = localStorage.getItem('isUserAuthenticated')
            const savedOrder = localStorage.getItem('order')
            
            if (savedAccount && savedIsAuth === 'true') {
                setAccount(JSON.parse(savedAccount))
                setIsUserAuthenticated(true)
            }
            
            if (savedOrder) {
                setOrder(JSON.parse(savedOrder))
            }

            setIsLoading(false)
        }

        loadUserSession()
    }, [])

    // Save order to localStorage when it changes
    useEffect(() => {
        if (order.length > 0) {
            localStorage.setItem('order', JSON.stringify(order))
        }
    }, [order])

    // Authentication methods
    const handleSignIn = (email, password) => {
        const savedAccount = localStorage.getItem('account')
        if (savedAccount) {
            const acc = JSON.parse(savedAccount)
            if (acc.email === email && acc.password === password) {
                setAccount(acc)
                setIsUserAuthenticated(true)
                localStorage.setItem('isUserAuthenticated', 'true')
                return true
            }
        }
        return false
    }

    const handleSignUp = (email, password, name) => {
        const newAccount = { email, password, name }
        setAccount(newAccount)
        setIsUserAuthenticated(true)
        localStorage.setItem('account', JSON.stringify(newAccount))
        localStorage.setItem('isUserAuthenticated', 'true')
    }

    const handleSignOut = () => {
        setIsUserAuthenticated(false)
        setAccount(null)
        setCartProducts([])
        localStorage.setItem('isUserAuthenticated', 'false')
        localStorage.removeItem('cart')
        closeProductDetail()
        closeCheckoutSideMenu()
    }

    // Shin-chan Toys (local products since API has no Toys category)
    const shinChanToys = [
        {
            id: 90001,
            title: 'Shin-chan Action Figure',
            price: 19,
            description: 'Adorable Shin-chan action figure with movable arms and legs. Perfect for collectors and fans of the beloved anime series.',
            images: ['/toys/shinchan-action-figure.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-action-figure.svg' }
        },
        {
            id: 90002,
            title: 'Shin-chan Plush Toy',
            price: 24,
            description: 'Soft and cuddly Shin-chan plush doll, 12 inches tall. Made with premium quality fabric, great as a gift or decoration.',
            images: ['/toys/shinchan-plush.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-plush.svg' }
        },
        {
            id: 90003,
            title: 'Shin-chan Family Figure Set',
            price: 39,
            description: 'Complete Nohara family figure set including Shin-chan, Himawari, Misae, Hiroshi, and Shiro. Collectible miniature figures.',
            images: ['/toys/shinchan-family.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-family.svg' }
        },
        {
            id: 90004,
            title: 'Shin-chan Pajama Dance Figure',
            price: 15,
            description: 'Iconic Shin-chan in his famous pajama dance pose. A fun desk ornament or collectible for anime enthusiasts.',
            images: ['/toys/shinchan-pajama.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-pajama.svg' }
        },
        {
            id: 90005,
            title: 'Shin-chan Shiro Dog Plush',
            price: 22,
            description: 'Fluffy white Shiro plush toy from Crayon Shin-chan. Super soft cotton filling, 10 inches tall.',
            images: ['/toys/shinchan-shiro.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-shiro.svg' }
        },
        {
            id: 90006,
            title: 'Shin-chan Chocobi Snack Toy Set',
            price: 18,
            description: 'Miniature Shin-chan with his favorite Chocobi snack box. Includes a small Chocobi keychain accessory.',
            images: ['/toys/shinchan-chocobi.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-chocobi.svg' }
        },
        {
            id: 90007,
            title: 'Shin-chan Building Blocks Set',
            price: 35,
            description: 'Build your own Shin-chan house with this 280-piece building blocks set. Compatible with major brick brands.',
            images: ['/toys/shinchan-blocks.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-blocks.svg' }
        },
        {
            id: 90008,
            title: 'Shin-chan Superhero Action Hero Figure',
            price: 28,
            description: 'Shin-chan dressed as Action Mask (Action Kamen), his favorite superhero. Articulated joints and cape included.',
            images: ['/toys/shinchan-hero.svg'],
            category: { id: 9001, name: 'Toys', image: '/toys/shinchan-hero.svg' }
        },
    ]

    // Curated Clothes collection with real photos
    const curatedClothes = [
        {
            id: 80001,
            title: 'Floral Maxi Dress',
            price: 59,
            description: 'Beautiful floral print maxi dress with a flattering A-line silhouette. Lightweight and flowy fabric, perfect for summer outings and casual gatherings.',
            images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80002,
            title: 'Elegant Evening Dress',
            price: 89,
            description: 'Stunning evening dress with a sleek fitted design. Ideal for parties, dinners, and special occasions. Features a flattering neckline and elegant draping.',
            images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80003,
            title: 'Casual Crop Top',
            price: 29,
            description: 'Trendy and comfortable crop top perfect for everyday wear. Pairs beautifully with high-waisted jeans or skirts for a chic casual look.',
            images: ['https://images.unsplash.com/photo-1562157873-818bc0726f68?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80004,
            title: 'Classic Blue Denim Jeans',
            price: 49,
            description: 'Premium quality blue denim jeans with a classic straight-leg cut. Features 5-pocket styling, durable stitching, and a comfortable mid-rise waist.',
            images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80005,
            title: 'Women Stiletto Heels',
            price: 75,
            description: 'Elegant stiletto heels with a pointed toe design. Perfect for formal events and adding a touch of glamour to any outfit. Cushioned insole for comfort.',
            images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80006,
            title: 'Traditional Kurtha',
            price: 45,
            description: 'Handcrafted traditional kurtha with intricate detailing. Made from breathable cotton fabric, perfect for festive occasions and daily ethnic wear.',
            images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80007,
            title: 'Formal Button-Down Shirt',
            price: 42,
            description: 'Crisp formal shirt with a tailored fit. Features a classic collar, button-down front, and breathable cotton blend fabric for all-day comfort.',
            images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80008,
            title: 'Ruffle Blouse Top',
            price: 35,
            description: 'Feminine ruffle blouse top with cascading details. Light and airy fabric, perfect for brunch dates, office wear, and weekend outings.',
            images: ['https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80009,
            title: 'Embroidered Kurtha Set',
            price: 55,
            description: 'Elegant kurtha with beautiful embroidery work. Features a comfortable round neck and three-quarter sleeves. Ideal for festivals and celebrations.',
            images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80010,
            title: 'Summer Wrap Dress',
            price: 48,
            description: 'Breezy summer wrap dress with a flattering waist tie. Lightweight fabric with a beautiful drape, perfect for beach days and summer brunches.',
            images: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80011,
            title: 'Slim Fit Black Jeans',
            price: 52,
            description: 'Modern slim-fit black jeans crafted from stretch denim. Sleek and versatile, pairs well with casual tees or dressed-up blazers.',
            images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80012,
            title: 'Polo Shirt',
            price: 38,
            description: 'Classic polo shirt with ribbed collar and two-button placket. Comfortable regular fit in premium cotton pique. Great for smart-casual looks.',
            images: ['https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80013,
            title: 'Linen Summer Shirt',
            price: 44,
            description: 'Relaxed-fit linen shirt perfect for warm weather. Breathable natural fabric with a laid-back coastal vibe. Roll-up sleeves for a casual touch.',
            images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80014,
            title: 'Pleated Midi Skirt',
            price: 42,
            description: 'Elegant pleated midi skirt with a satin finish. Flows beautifully when you walk. Pairs perfectly with tucked-in blouses and heels.',
            images: ['https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80015,
            title: 'Denim Jacket',
            price: 68,
            description: 'Classic denim jacket with a vintage wash. Features button front closure, chest pockets, and adjustable waist tabs. A timeless layering essential.',
            images: ['https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80016,
            title: 'Printed Anarkali Kurtha',
            price: 62,
            description: 'Gorgeous printed Anarkali kurtha with flared silhouette. Traditional prints on premium fabric, perfect for weddings and festive gatherings.',
            images: ['https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80017,
            title: 'High-Waisted Trousers',
            price: 46,
            description: 'Tailored high-waisted trousers with a straight leg. Polished and professional, ideal for office wear or smart-casual evening looks.',
            images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80018,
            title: 'Oversized Graphic Tee',
            price: 28,
            description: 'Trendy oversized graphic t-shirt in soft cotton. Relaxed streetwear vibes with a bold print. Perfect for pairing with shorts or layering.',
            images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80019,
            title: 'Silk Saree Blouse',
            price: 36,
            description: 'Beautifully crafted silk blouse designed to pair with sarees and lehengas. Features intricate detailing on sleeves and a comfortable fit.',
            images: ['https://images.unsplash.com/photo-1617627143233-46e3b5909738?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1617627143233-46e3b5909738?w=80&h=80&fit=crop&q=80' }
        },
        {
            id: 80020,
            title: 'Chinos Pants',
            price: 44,
            description: 'Comfortable khaki chinos with a slim tapered fit. Versatile and easy to dress up or down. Stretch cotton for all-day comfort.',
            images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=480&h=600&fit=crop&q=80'],
            category: { id: 8001, name: 'Clothes', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=80&h=80&fit=crop&q=80' }
        },
    ]

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://api.escuelajs.co/api/v1/products')
                const data = await response.json()
                // Replace API clothes with our curated collection
                const nonClothes = data.filter(item => item.category?.name?.toLowerCase() !== 'clothes')
                setItems([...nonClothes, ...curatedClothes, ...shinChanToys])
            } catch (error) {
                console.error('Error fetching products:', error)
                setItems([...curatedClothes, ...shinChanToys])
            }
        }

        fetchProducts()
    }, [])

    // Generate pseudo-random but stable rating & discount from product id
    const getProductMeta = useCallback((product) => {
        const seed = product.id
        const rating = 3 + ((seed * 7 + 3) % 20) / 10  // 3.0 – 4.9
        const hasDiscount = seed % 3 === 0
        const discountPercent = hasDiscount ? 10 + (seed % 4) * 5 : 0  // 10, 15, 20, 25
        const originalPrice = hasDiscount
            ? Math.round(product.price / (1 - discountPercent / 100))
            : product.price
        return { rating: Math.round(rating * 10) / 10, hasDiscount, discountPercent, originalPrice }
    }, [])

    // Memoized filter pipeline
    const filteredItemsByTitle = useMemo(() => {
        if (!searchByTitle || !items) return items
        return items.filter(item => 
            item.title.toLowerCase().includes(searchByTitle.toLowerCase())
        )
    }, [items, searchByTitle])

    const filteredItemsByCategory = useMemo(() => {
        if (!searchByCategory || !filteredItemsByTitle) return filteredItemsByTitle
        return filteredItemsByTitle?.filter(item => 
            item.category.name.toLowerCase().includes(searchByCategory.toLowerCase())
        )
    }, [filteredItemsByTitle, searchByCategory])

    const filteredItemsByPrice = useMemo(() => {
        if (!filteredItemsByCategory) return filteredItemsByCategory
        return filteredItemsByCategory.filter(item =>
            item.price >= priceRange[0] && item.price <= priceRange[1]
        )
    }, [filteredItemsByCategory, priceRange])

    const filteredItemsByRating = useMemo(() => {
        if (!filteredItemsByPrice || ratingFilter === 0) return filteredItemsByPrice
        return filteredItemsByPrice.filter(item => {
            const { rating } = getProductMeta(item)
            return rating >= ratingFilter
        })
    }, [filteredItemsByPrice, ratingFilter, getProductMeta])

    const sortedItems = useMemo(() => {
        if (!filteredItemsByRating) return filteredItemsByRating
        const sorted = [...filteredItemsByRating]
        if (sortOrder === 'price-asc') sorted.sort((a, b) => a.price - b.price)
        else if (sortOrder === 'price-desc') sorted.sort((a, b) => b.price - a.price)
        return sorted
    }, [filteredItemsByRating, sortOrder])

    useEffect(() => {
        setFilteredItems(sortedItems)
    }, [sortedItems])

    // Cart methods — with quantity support
    const addToCart = (product) => {
        setCartProducts(prev => {
            const existing = prev.find(p => p.id === product.id)
            if (existing) {
                return prev.map(p => p.id === product.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p)
            }
            return [...prev, { ...product, quantity: 1 }]
        })
        openCheckoutSideMenu()
    }

    const removeFromCart = (id) => {
        setCartProducts(prev => prev.filter(product => product.id !== id))
    }

    const updateCartQuantity = (id, delta) => {
        setCartProducts(prev => prev.map(p => {
            if (p.id !== id) return p
            const newQty = (p.quantity || 1) + delta
            return newQty <= 0 ? null : { ...p, quantity: newQty }
        }).filter(Boolean))
    }

    // Wishlist methods
    const toggleWishlist = (product) => {
        setWishlistItems(prev => {
            const exists = prev.find(p => p.id === product.id)
            if (exists) return prev.filter(p => p.id !== product.id)
            return [...prev, product]
        })
    }

    const isInWishlist = (id) => wishlistItems.some(p => p.id === id)

    const contextValue = {
        // Cart
        cartProducts,
        setCartProducts,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        order,
        setOrder,

        // Wishlist
        wishlistItems,
        toggleWishlist,
        isInWishlist,

        // UI
        isProductDetailOpen,
        openProductDetail,
        closeProductDetail,
        isCheckoutSideMenuOpen,
        openCheckoutSideMenu,
        closeCheckoutSideMenu,
        productToShow,
        setProductToShow,
        isLoading,

        // Products
        items,
        filteredItems,
        searchByTitle,
        setSearchByTitle,
        searchByCategory,
        setSearchByCategory,
        getProductMeta,

        // Advanced filters
        priceRange,
        setPriceRange,
        ratingFilter,
        setRatingFilter,
        sortOrder,
        setSortOrder,

        // User
        account,
        isUserAuthenticated,
        handleSignIn,
        handleSignUp,
        handleSignOut
    }

    return (
        <ShoppingCartContext.Provider value={contextValue}>
            {children}
        </ShoppingCartContext.Provider>
    )
}