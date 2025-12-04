//Header
// App Logo and App links
// Home, Cart, About Us, Contact US

import { useContext, useState } from "react";
import { LOGO_SRC,  HOME_ICN,  CART_ICN,  ABOUT_US,  CONTACT_US} from "../utils/constants";
import { Link } from "react-router";
import useNetworkConnect from "../utils/useNetworkConnect";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
  const {loginName} = useContext(UserContext);

  //console.log(loginName);

  const isConnected = useNetworkConnect();
  const [btnContext, SetbtnContext] = useState("Login");

  //Selector
  const cartItems = useSelector((store) => store.cart.items)
  return (
    <div className="flex items-center justify-between bg-gray-100">
      <div className="w-30">
        <img src={LOGO_SRC}></img>
      </div>
      <div className="content-end flex items-center">
        <ul className="flex">
          <li className="m-3 p-4">
            IsConnected {isConnected ? <span>✅</span> : <span>❌</span>}
          </li>
          <li className="m-3 p-4 flex">
            <Link to={"/"}>Home</Link>
            <img src={HOME_ICN} style={{ width: "20px", height: "20px" }}></img>
          </li>
          <li className="m-3 p-4 text-lg font-bold flex" data-testid="cartitems">
            <Link to={"/cart"}>Cart - ({cartItems.length} items)</Link>
            <img src={CART_ICN} style={{ width: "20px", height: "20px" }}></img>
          </li>
          <li className="m-3 p-4 flex">
            <Link to={"/aboutus"}>About Us</Link>
            <img src={ABOUT_US} style={{ width: "20px", height: "20px" }}></img>
          </li>
          <li className="m-3 p-4 flex">
            <Link to={"/contactus"} className="flex">
              Contact Us
            </Link>
            <img
              src={CONTACT_US}
              style={{ width: "20px", height: "20px" }}
            ></img>
          </li>
          <li className="px-4 py-5 m-2">{loginName}</li>
        </ul>
        <button
          className="bg-blue-600 text-white px-4 mx-3 rounded h-10"
          onClick={() => {
            btnContext == "Login"
              ? SetbtnContext("LogOut")
              : SetbtnContext("Login");
          }}>
          {btnContext}
        </button>
      </div>
    </div>
  );
};

export default Header;
