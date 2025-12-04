import Header from "../Header";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { store } from "../../utils/Data/store";
import { BrowserRouter } from "react-router";

it("Should load login button in the Header component succefully", () => {
  //render function
  render(
    <BrowserRouter>
      <Provider store={store}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  //Act
  //const loginbtn = screen.getByRole("button")

  //if in case page has multiple buttons and i wat to get only one button with name
  const loginbtn = screen.getByRole("button", { name: "Login" });

  //Assert
  expect(loginbtn).toBeInTheDocument();
});

it("Should load the cart items count by default as zero in the component succefully", () => {
  //render function
  render(
    <BrowserRouter>
      <Provider store={store}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  //Act
  const cartItems = screen.getByText("Cart - (0 items)");

  //Assert
  expect(cartItems).toBeInTheDocument();
});

it("Should change login button to logout on click in the component succefully", () => {
  //render function
  render(
    <BrowserRouter>
      <Provider store={store}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  //Act
  const loginbtn = screen.getByText("Login");

  //fireEvent is used to trigger event on the controls for testing and this comes from @testing-library/react
  fireEvent.click(loginbtn);

  //Assert
  const logout = screen.getByText("LogOut");

  expect(logout).toBeInTheDocument();
});
