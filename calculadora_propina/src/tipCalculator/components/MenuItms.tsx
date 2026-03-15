import { useState } from "react"
import type { MenuItems, orderItem } from "../interface/menuItems.interface"

interface props {
    item: MenuItems
    addItem: (item: MenuItems) => void
}

export const MenuItms = ({ item, addItem }: props) => {


    const handleClick = () => {
        addItem(item)
    }

    return (
        <button
            className="border-2 border-cyan-800 hover:bg-cyan-700 hover:text-white w-full p-3 flex justify-between"
            onClick={handleClick}
        >

            <p>{item.name}</p>
            <p className="font-black">${item.price}</p>
        </button>
    )
}
