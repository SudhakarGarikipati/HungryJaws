import MenuItem from "./MenuItem";
import { useDispatch, useSelector } from "react-redux";
import { clearItems } from "../utils/Cart/cartSlice";

const Cart = () => {
  //Dispatch item invoke the action from the cart slice
  const dispatch = useDispatch();
  const clearCartHandle = () => {
    dispatch(clearItems());
  };

  //Make sure you subscribe to the right protion of the store, this will have performance impact
  const cartItems = useSelector((store) => store.cart.items);
  const count = cartItems.length;
  console.log(count);
  return (
    <div>
      <div className="w-6/12 mx-auto text-center font-bold">
        <label className="text-3xl text-center">Cart</label>
        <button
          className="cursor-pointer text-white bg-blue-600 rounded-lg border-2 m-4 p-2"
          onClick={clearCartHandle}
        >
          Clear Cart
        </button>
      </div>
      <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4">
       { count > 0 ? <MenuItem itemCards={cartItems} />: <label>List Is Empty</label>}
      </div>
    </div>
  );
};
export default Cart;
