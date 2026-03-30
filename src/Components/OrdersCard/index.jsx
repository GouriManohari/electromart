import { ChevronRightIcon } from "@heroicons/react/24/solid"

const OrdersCard = ({ totalPrice, totalProducts, date }) => {
    return (
        <div className="flex justify-between items-center mb-3 border border-gray-200 rounded-xl p-4 w-80 hover:border-primary-200 hover:shadow-sm transition-all">
            <div className="flex justify-between w-full">
                <p className="flex flex-col">
                    <span className="text-sm text-gray-500">{date || 'Order'}</span>
                    <span className="text-sm font-medium text-gray-700">{totalProducts} items</span>
                </p>
                <p className="flex items-center gap-2">
                    <span className="font-bold text-xl text-primary-600">${typeof totalPrice === 'number' ? totalPrice.toFixed(2) : totalPrice}</span>
                    <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                </p>
            </div>
        </div>
    )
}

export default OrdersCard