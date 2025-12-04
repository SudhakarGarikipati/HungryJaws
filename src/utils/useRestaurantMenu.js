import { useEffect, useState } from "react";
import { Menu_URL } from "./constants";

const useRestaurantMenu = (restId) => {
const [restInfo, setRestInfo] = useState(null);
  useEffect(()=>{
    fetchRestaurantMenu();
  }, []);

   const fetchRestaurantMenu = async () => {

    const data = await fetch(Menu_URL+ restId);
    const json = await data.json();
    setRestInfo(json);
  };
  return restInfo;
}

export default useRestaurantMenu;


  