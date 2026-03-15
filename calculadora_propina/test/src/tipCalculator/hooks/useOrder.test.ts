import { describe, expect, test } from "vitest";
import { act, render, renderHook } from "@testing-library/react";
import useOrder from "../../../../src/tipCalculator/hooks/useOrder";
import {
  MenuItems,
  orderItem,
} from "../../../../src/tipCalculator/interface/menuItems.interface";

describe("userOrder", () => {
  test("Should return default values and methods", () => {
    const { result } = renderHook(() => useOrder());

    expect(result.current.orders.length).toBe(0);
    expect(result.current.tip).toBe(0);
    expect(result.current.tip).toBe(0);
    expect(result.current.addItem).toBeDefined();
    expect(result.current.removeItem).toBeDefined();
    expect(result.current.placeOrder).toBeDefined();
  });

  test("Should add a list of orders", () => {
    const { result } = renderHook(() => useOrder());
    const item: MenuItems = {
      id: 1,
      name: "Pizza a la Leña Chica",
      price: 30,
    };

    act(() => {
      result.current.addItem(item);
    });
    act(() => {
      result.current.addItem(item);
    });

    expect(result.current.orders.length).toBe(1);
    expect(result.current.orders[0].quantity).toBe(2);
  });

  test("Should add diferent orders a list of orders", () => {
    const { result } = renderHook(() => useOrder());
    const item1: MenuItems = {
      id: 1,
      name: "Pizza a la Leña Chica",
      price: 30,
    };
    const item2: MenuItems = {
      id: 2,
      name: "Pizza a la Leña Mediana",
      price: 50,
    };

    act(() => {
      result.current.addItem(item1);
    });
    act(() => {
      result.current.addItem(item2);
    });

    expect(result.current.orders.length).toBe(2);
  });

  test("Should add quantity property to new item", () => {
    const { result } = renderHook(() => useOrder());
    const item: MenuItems = {
      id: 1,
      name: "Pizza a la Leña Chica",
      price: 30,
    };

    act(() => {
      result.current.addItem(item);
    });

    expect(result.current.orders[0]).toEqual({
      ...item,
      quantity: 1,
    });
  });

  test("Should remove item a list of orders", () => {
    const { result } = renderHook(() => useOrder());
    const item: MenuItems = {
      id: 1,
      name: "Pizza a la Leña Chica",
      price: 30,
    };

    act(() => {
      result.current.addItem(item);
    });
    act(() => {
      result.current.removeItem(item.id);
    });

    expect(result.current.orders.length).toBe(0);
  });

  test("Should clear items a list of orders", () => {
    const { result } = renderHook(() => useOrder());
    const item: MenuItems = {
      id: 1,
      name: "Pizza a la Leña Chica",
      price: 30,
    };

    act(() => {
      result.current.addItem(item);
    });
    act(() => {
      result.current.placeOrder();
    });

    expect(result.current.orders).toEqual([]);
  });
});
