import RestCard from "./RestCards";
import { SRC_BTN } from "../utils/constants";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

//Body
//Search
//Input text and Search button
//RestaurantContainer
//RestCard
//Image
//Name
//Cuisine
//rating
//Prep Time

const PageBody = () => {
  const [restResult, setRestResult] = useState([]);
  const [filterRests, setfilterRests] = useState([]);
  const [searchStr, SetsearchStr] = useState("");
  //console.log("Search text updated..!")
  useEffect(() => {
    fetchRestaurants();
  }, []);

  async function fetchRestaurants() {
    console.log("useEffect invoked....!")
    const response = await fetch(
      // "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    var json = await response.json();
    //console.log(json.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    // optional chaining
    setRestResult(
      json.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
     setfilterRests(
      json.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  }

  //Conditional return or ternary operator
  return restResult.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="pageBody">
      <div className="rest-search">
        <input type="text" className="search-box" value={searchStr} onChange={(evntArgs)=>{
          SetsearchStr(evntArgs.target.value)
        }} />
        <button
          className="searchbutton"
          onClick={() => {
            const searchRes = restResult.filter(
              (rst) => rst.info.name.toLowerCase().includes(searchStr.toLowerCase())
            );
            if (searchRes.length > 0) {
              setfilterRests(searchRes);
            }
          }}>
          <img src={SRC_BTN}></img>
        </button>
      </div>
      <div className="restaurants">
       
        {filterRests?.map((rest) => (
        <RestCard key={rest.info.id} restaurant={rest} />
        ))}
      </div>
    </div>
  );
};

export default PageBody;
