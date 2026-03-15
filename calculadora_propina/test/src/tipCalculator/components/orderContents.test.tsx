import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { OrderContents } from '../../../../src/tipCalculator/components/OrderContents';
import { MenuItems, orderItem } from "../../../../src/tipCalculator/interface/menuItems.interface";

describe("MenuItems", () => {

    test("Should empty message when order es empty", () => {

        const ordersMock: orderItem[] = []
        const removeItemMock = vi.fn();

        const { container } = render(<OrderContents orders={ordersMock} removeItem={removeItemMock} />)

        const p = container.querySelector('p');

        expect(p?.innerHTML).toContain('La orden esta vacia');

    })

    test("Should render Item Correctly", () => {
        const ordersMock = [
            { id: 1, name: "Pizza", price: 30, quantity: 1 },
            { id: 2, name: "Burger", price: 20, quantity: 2 },
            { id: 3, name: "Papas", price: 10, quantity: 3 },
        ];
        const removeItemMock = vi.fn();

        render(<OrderContents orders={ordersMock} removeItem={removeItemMock} />)

        const buttons = screen.getAllByRole('button', { name: 'X' });

        expect(buttons.length).toBe(ordersMock.length);

    })
    test("Should remove item when X button is clicked", () => {
        const ordersMock = [
            { id: 1, name: "Pizza", price: 30, quantity: 1 },

        ];
        const removeItemMock = vi.fn();

        render(<OrderContents orders={ordersMock} removeItem={removeItemMock} />)

        const button = screen.getByRole("button", { name: "X" });
        fireEvent.click(button);

        expect(removeItemMock).toHaveBeenCalledTimes(1);
        expect(removeItemMock).toHaveBeenCalledWith(1);


    })

})