import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { OrderTotals } from '../../../../src/tipCalculator/components/OrderTotals';
import { orderItem } from "../../../../src/tipCalculator/interface/menuItems.interface";
import { formatCurrency } from "../../../../src/tipCalculator/helpers/formatCurrency";

describe("OrderTotals", () => {

    test("should is desabled the button when not exist element in list of orders", () => {
        const orders: orderItem[] = [];
        const tip = 0;
        const placeHorder = vi.fn();

        render(<OrderTotals orders={orders} tip={tip} placeOrder={placeHorder} />)

        const button = screen.getByRole('button', { name: 'Guardar Orden' }) as HTMLButtonElement;

        expect(button).toHaveProperty('disabled', true);
        expect(button.disabled).toBe(true);

    })
    test("Should calculate is appear correcty", () => {
        const ordersMock = [
            { id: 1, name: "Pizza", price: 30, quantity: 1 },
            { id: 2, name: "Burger", price: 20, quantity: 2 },
            { id: 3, name: "Papas", price: 10, quantity: 3 },
        ];
        const tip = .10;
        const placeHorder = vi.fn();

        render(<OrderTotals orders={ordersMock} tip={tip} placeOrder={placeHorder} />)

        const subTotalAmount = 100;
        const tipAmount = subTotalAmount * .10;
        const totalAmount = subTotalAmount + tipAmount;

        expect(screen.getByText(formatCurrency(subTotalAmount))).toBeTruthy()

    })
    test("Should reinice el componet when click button", () => {
        const ordersMock = [
            { id: 1, name: "Pizza", price: 30, quantity: 1 },
            { id: 2, name: "Burger", price: 20, quantity: 2 },
            { id: 3, name: "Papas", price: 10, quantity: 3 },
        ];
        const tip = .10;
        const placeHorder = vi.fn();

        render(<OrderTotals orders={ordersMock} tip={tip} placeOrder={placeHorder} />)

        const button = screen.getByRole('button', { name: 'Guardar Orden' }) as HTMLButtonElement;
        fireEvent.click(button);

        expect(placeHorder).toHaveBeenCalledTimes(1);

    })





})