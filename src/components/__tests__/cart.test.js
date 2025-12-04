import { act } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import RestaurantMenu from "../RestaurantMenu";
import RestMenu from "../Mocks/restaurantMenu.json";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import { store } from "../../utils/Data/store";
import "@testing-library/jest-dom";
import Header from "../Header";
import Cart from "../Cart";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => Promise.resolve(RestMenu),
  });
});

it("Should load the restaurant menu component", async () => {
  await act(async () =>
    render(
      <Provider store={store}>
        <RestaurantMenu />
      </Provider>
    )
  );

  const acrdnHeader = screen.getByText("Starters (3)");

  fireEvent.click(acrdnHeader);

  const ChickenManchurian = screen.getByText("Chicken Manchurian");

  expect(ChickenManchurian).toBeInTheDocument();

  const MenuItems = screen.getAllByTestId("itemcard");

  expect(MenuItems.length).toBe(3);
});

it("Add button click on menu item Should update the cart in the header with selected items", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <Provider store={store}>
          <Header />
          <RestaurantMenu />
          <Cart/>
        </Provider>
      </BrowserRouter>
    )
  );

  const acrdnHeader = screen.getByText("Starters (3)");

  fireEvent.click(acrdnHeader);

  const CartItems = screen.getByTestId("cartitems");

  expect(CartItems.textContent).toBe("Cart - (0 items)");
  const MenuItems = screen.getAllByTestId("itemcard");

  expect(MenuItems.length).toBe(3);

  const AddBtn = screen.getAllByRole("button", { name: "Add +" });

  fireEvent.click(AddBtn[0]);
 
  expect(CartItems.textContent).toBe("Cart - (1 items)");
  const ClearCartBtn = screen.getByRole("button",{name: "Clear Cart"});
  expect(ClearCartBtn).toBeInTheDocument();

  fireEvent.click(ClearCartBtn);
  const ListIsEmpty =  screen.getByText("List Is Empty");
  expect(ListIsEmpty).toBeInTheDocument();

});
