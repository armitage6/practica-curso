import { formatCurrency } from "../helpers/formatCurrency"
import type { orderItem } from "../interface/menuItems.interface"

interface props {
    orders: orderItem[]
    removeItem: (id: number) => void
}

export const OrderContents = ({ orders, removeItem }: props) => {

    const handledOnclick = (id: number) => {
        removeItem(id)
    }

    return (
        <div>
            <h2 className="font-black text-4xl">Consumo</h2>

            <div className="space-y-3 mt-10">
                {orders.length === 0 ?
                    <p className="text-center"> La orden esta vacia</p>
                    : (
                        orders.map(item => (
                            <div
                                className="flex justify-between border-t border-gray-200 py-5 last-of-type:border-b items-center"
                                key={item.id}>
                                <div>
                                    <p className="text-lg">
                                        {item.name} - {formatCurrency(item.price)}
                                    </p>
                                    <p className="font-black">
                                        Cantidad: {item.quantity} - {formatCurrency(item.price * item.quantity)}
                                    </p>
                                </div>


                                <button
                                    className="bg-red-600 h-8 w-8 rounded-full text-white font-black"
                                    onClick={() => handledOnclick(item.id)}
                                >
                                    X
                                </button>
                            </div>
                        ))
                    )
                }
            </div>

        </div>
    )
}
