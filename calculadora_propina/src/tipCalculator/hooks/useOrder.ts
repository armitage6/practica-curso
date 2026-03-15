import { useEffect, useState } from "react";
import type { MenuItems, orderItem } from "../interface/menuItems.interface";

export default function useOrder() {
  const [orders, setOrders] = useState<orderItem[]>([]);
  const [tip, setTip] = useState(0);



  const addItem = (item: MenuItems) => {
    const exist = orders.findIndex((menu) => menu.id === item.id);

    if (exist >= 0) {
      const newItem = orders.map((menu) => {
        if (menu.id === item.id) {
          return {
            ...menu,
            quantity: menu.quantity + 1,
          };
        } else {
          return menu;
        }
      });
      setOrders(newItem);
    } else {
      const newItem = { ...item, quantity: 1 };
      setOrders([...orders, newItem]);
    }
  };

  const removeItem = (id: number) => {
    const newItem = orders.filter((order) => order.id !== id);
    setOrders(newItem);
    if (newItem.length === 0) {
      setTip(0);
    }
  };

  const placeOrder = () => {
    setOrders([]);
    setTip(0)
  };

  return {
    orders,
    tip,
    setTip,
    addItem,
    removeItem,
    placeOrder,
  };
}
