import { render, screen } from "@testing-library/react";
import RestCard, { withVeeganLable } from "../RestCards";
import "@testing-library/jest-dom";
import Mockcard from "../Mocks/restaurantMock.json"

describe("Rest card tests...",  ()=>{
beforeEach(()=>{
    console.log("Before each test executed...!")
});

it("Should validate the restaurant card is loaded with data.",()=>{

    //console.log(Mockcard);
    render(<RestCard restaurant={Mockcard} />);

    //act
    const restName = screen.getByText("Pasta Palace");

    //Assert
    expect(restName).toBeInTheDocument();

});

it("Should validate the restaurant card with promote label is loaded with data.",()=>{

    const LabeledCard = withVeeganLable(RestCard);
    render(<LabeledCard restaurant={Mockcard} />);

    //act
    const restName = screen.getByText("Veegan");

    //Assert
    expect(restName).toBeInTheDocument();

});

});