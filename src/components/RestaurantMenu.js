import { Rat_IMG } from "../utils/constants";
import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import MenuCards from "./MenuCards";
import { useState } from "react";

const RestaurantMenu = () => {

  const [selectedIndex, setselectedIndex] = useState(1);
  const [showItem, setShowItem] = useState(true);
  const { id } = useParams();
  const restInfo = useRestaurantMenu(id);

  const restData = restInfo?.data?.cards[2]?.card?.card?.info;
  const restaurantMenuCards =
    restInfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (card) => card?.card != null
    );

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold py-4">{restData?.name}</h1>
      <div>
        <p>
          {restData?.avgRating +
            "  (" +
            restData?.totalRatingsString +
            ")  - " +
            restData?.costForTwo}
        </p>
        <h4 style={{ color: "orange" }}>{restData?.cuisines.join(", ")}</h4>
        <h4>Outlet: {restData?.locality}</h4>
        <h4>Delivery Time: In {restData?.sla?.slaString}</h4>
      </div>
      <hr style={{ height: "8px", backgroundColor: "grey" }} />
      {/*Accordian for menu items */}
      {restaurantMenuCards?.map((card, index) => (
        //it is controlled components, react state lift up
        <MenuCards 
        card={card.card.card} 
        key={card.card.card.title} 
        showItems={index===selectedIndex && showItem} 
        setselectedIndex ={(num) => setselectedIndex(num)} //setState function passed as parameter.
        setShowItem = {(boolVal) => setShowItem(boolVal)}
        index={index}       
      />
      ))}
    </div>
  );
};

export default RestaurantMenu;
