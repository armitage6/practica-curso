import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MenuItms } from '../../../../src/tipCalculator/components/MenuItms';

describe("MenuItems", () => {

    test("Should Call addItem with the item when button is click", () => {
        const item = {
            id: 1,
            name: "Pizza a la Leña",
            price: 30,
        };


        const addItemMock = vi.fn();
        render(<MenuItms item={item} addItem={addItemMock} />)

        const button = screen.getByRole("button");

        fireEvent.click(button);

        expect(addItemMock).toHaveBeenCalledTimes(1);
        expect(addItemMock).toHaveBeenCalledWith(item);


    })

})