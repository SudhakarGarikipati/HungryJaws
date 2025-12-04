import { fireEvent, render, screen } from "@testing-library/react";
import PageBody from "../PageBody";
import MockData from "../Mocks/restaurantlist.json";
import { act } from "react";
import { BrowserRouter } from "react-router";
import "@testing-library/jest-dom";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(MockData);
    },
  });
});

test("Should load the PageBody component with search button successfully", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <PageBody />
      </BrowserRouter>
    )
  );

  //Should load with rest cards
  const allCards = screen.getAllByTestId("restcard");

  expect(allCards.length).toBe(9);

  const searchbtn = screen.getByText("Search");

  const searchIp = screen.getByTestId("searchStr");

  //verification
  expect(searchbtn).toBeInTheDocument();

  fireEvent.change(searchIp, {target: {value:"Pizza"}});

  fireEvent.click(searchbtn);

  //Should load with only one rest card
  const filterCards = screen.getAllByTestId("restcard");

  expect(filterCards.length).toBe(1);

});
