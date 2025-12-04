import { render , screen} from "@testing-library/react"
import ContactUs from "../ContactUs";
import "@testing-library/jest-dom"

//Testcase can be written with test/it
test("Should load the contact us component",() => {
    render(<ContactUs/>)
    const header = screen.getByRole("heading");
    //Assert
    expect(header).toBeInTheDocument("Contact Us, We're Here to Help")
});

it("Verify button was loaded in the contact us component",() => {
    render(<ContactUs/>)
    const header = screen.getByRole("button");
    //Assert
    expect(header).toBeInTheDocument("Add");
});

test("Verify button was  wuth getbytext in the contact us component",() => {
    render(<ContactUs/>)
    const header = screen.getByText("Add");
    //Assert
    expect(header).toBeInTheDocument();
});

test("Verify input placehoolder with message loaded in the contact us component",() => {
    render(<ContactUs/>)
    const message = screen.getByPlaceholderText("message");
    //Assert
    expect(message).toBeInTheDocument();
});

test("Verify 2 input boxes loaded loaded in the contact us component",() => {
    render(<ContactUs/>)
    const inputCtls = screen.getAllByRole("textbox");
    //Assert
    expect(inputCtls.length).toBe(2);
});