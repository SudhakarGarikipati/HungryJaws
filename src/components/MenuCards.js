import MenuItem from "./MenuItem";

const MenuCards = ({
  card,
  showItems,
  setselectedIndex,
  index,
  setShowItem,
}) => {
  function handleClick() {
    //Updating the state variable of the parent through function parameter.
    setselectedIndex(index);
    setShowItem(!showItems);
  }
  return (
    <div>
      <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4">
        {/*Header*/}
        <div
          className="flex justify-between cursor-pointer"
          onClick={handleClick}
        >
          <span className="font-bold text-lg">
            {card.title} ({card.itemCards.length})
          </span>
          <span className="text-3xl font-bold text-gray-400">↓</span>
        </div>
        {/*Body*/}
        {showItems && <MenuItem itemCards={card?.itemCards} />}
      </div>
    </div>
  );
};
export default MenuCards;
