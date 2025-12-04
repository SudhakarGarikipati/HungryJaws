import { useDispatch } from "react-redux";
import { LCL_SRC } from "../utils/constants";
import { addItem } from "../utils/Cart/cartSlice";

const MenuItem = ({ itemCards }) => {

  const dispatch  = useDispatch();
  const addhandle = (name) => {
    dispatch(addItem(name))
  };

  return itemCards.map((cr) => (
    <div data-testid="itemcard"
      className="p-2 m-2 border-gray-200 border-b-2 text-left flex justify-between"
      key={cr.card.info.id}
    >
      <div className="w-9/12">
        <h3>{cr.card.info.category}</h3>
        <h5>{cr.card.info.name}</h5>
        <h5>₹ ({cr.card.info.price / 100})</h5>
        <p>{cr.card.info.description}</p>
      </div>
      <div className="w-3/12 relative group">
        <button
          className="absolute bottom-2 right-2 p-2 bg-black text-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          onClick={() => addhandle(cr)}
        >
          Add +
        </button>
        <img
          className="w-full rounded-md"
          src={LCL_SRC + cr.card.info.imageId}
        ></img>
      </div>
    </div>
  ));
};
export default MenuItem;
