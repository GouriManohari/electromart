import { XMarkIcon, PlusIcon, MinusIcon } from "@heroicons/react/24/solid"

const OrderCard = ({ id, title, imageUrl, price, quantity, handleDelete, handleQuantityChange }) => {
    const qty = quantity || 1

    return (
        <div className="flex justify-between items-center mb-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
                <figure className="w-16 h-16 flex-shrink-0">
                    <img className="w-full h-full rounded-lg object-cover"
                    src={imageUrl}
                    alt={title}
                    loading='lazy' />
                </figure>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{title}</p>
                    <p className="text-sm text-gray-500">${price} × {qty}</p>
                </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
                {handleQuantityChange && (
                    <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                            onClick={() => handleQuantityChange(id, -1)}
                            className="p-1 hover:bg-gray-100 rounded-l-lg transition-colors">
                            <MinusIcon className="h-4 w-4 text-gray-600" />
                        </button>
                        <span className="px-2 text-sm font-medium min-w-[24px] text-center">{qty}</span>
                        <button
                            onClick={() => handleQuantityChange(id, 1)}
                            className="p-1 hover:bg-gray-100 rounded-r-lg transition-colors">
                            <PlusIcon className="h-4 w-4 text-gray-600" />
                        </button>
                    </div>
                )}
                <p className="text-sm font-semibold text-gray-800 min-w-[50px] text-right">${(price * qty).toFixed(2)}</p>
                {handleDelete && (
                    <button onClick={() => handleDelete(id)} className="p-1 hover:bg-red-50 rounded-lg transition-colors">
                        <XMarkIcon className="h-5 w-5 text-gray-400 hover:text-accent-500" />
                    </button>
                )}
            </div>
        </div>
    )
}

export default OrderCard