import { useMemo } from "react"
import type { orderItem } from "../interface/menuItems.interface"
import { formatCurrency } from '../helpers/formatCurrency';

interface props {
    orders: orderItem[];
    tip: number;
    placeOrder: () => void
}

export const OrderTotals = ({ orders, tip, placeOrder }: props) => {

    const subTotalAmount = useMemo(() => orders.reduce((total, item) => total + (item.quantity * item.price), 0), [orders])

    const tipAmount = useMemo(() => subTotalAmount * tip, [tip, orders])
    const totalAmount = useMemo(() => subTotalAmount + tipAmount, [tip, orders])


    return (
        <>
            <div className='space-y-3'>
                <h2 className='font-black text-2xl'>Totales y Propinas:</h2>
                <p>Subtotal a pagar: {''}
                    <span className='font-bold'>{formatCurrency(subTotalAmount)}</span>

                </p>
                <p>Propina: {''}
                    <span className='font-bold'>{formatCurrency(tipAmount)}</span>

                </p>
                <p>Total a Pagar: {''}
                    <span className='font-bold'>{formatCurrency(totalAmount)}</span>

                </p>
            </div>


            <button
                className="w-full bg-black p-3 uppercase text-white font-bold mt-10 disabled:opacity-10"
                disabled={totalAmount === 0}
                onClick={placeOrder}
            >Guardar Orden</button>

        </>
    )
}
