import RestCard, { withVeeganLable } from "./RestCards";
import { SRC_BTN } from "../utils/constants";
import { useContext, useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router";
import UserContext from "../utils/UserContext";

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

const RestCardWithVeganLable = withVeeganLable(RestCard);

const PageBody = () => {
  const [restResult, setRestResult] = useState([]);
  const [filterRests, setfilterRests] = useState([]);
  const [searchStr, SetsearchStr] = useState("");

  const { loginName, setUserName } = useContext(UserContext);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  async function fetchRestaurants() {
    const response = await fetch(
      "https://namastedev.com/api/v1/listRestaurants"
    );
    var json = await response.json();
    // optional chaining
    //console.log(json)
    setRestResult(
      json.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
    setfilterRests(
      json.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
  }

  //Conditional return or ternary operator
  return restResult.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="border-amber-100 border-2 min-h-screen">
      <div className="bg-white p-4 rounded shadow-md w-full">
        <input
          type="text"
          data-testid="searchStr"
          className="border px-4 py-2"
          value={searchStr}
          onChange={(evntArgs) => {
            SetsearchStr(evntArgs.target.value);
          }}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded mx-4"
          onClick={() => {
            const searchRes = restResult.filter((rst) =>
              rst.info.name.toLowerCase().includes(searchStr.toLowerCase())
            );
            if (searchRes.length > 0) {
              setfilterRests(searchRes);
            }
          }}
        >
          {" "}
          Search
          {/* <img className="h-18 p-4" src={SRC_BTN}></img> */}
        </button>
        <input
          className="border-2 border-blue-600 p-2 m-4"
          type="text"
          value={loginName}
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>
      <div className="flex items-stretch flex-wrap p-0">
        {filterRests?.map((rest) => (
          <Link to={"/restaurants/" + rest.info.id} key={rest.info.id}>
            {rest.info.veg ? (
              <RestCardWithVeganLable restaurant={rest} />
            ) : (
              <RestCard restaurant={rest} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PageBody;
