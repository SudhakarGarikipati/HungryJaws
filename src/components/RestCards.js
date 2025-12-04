import {CDN_SRC, Rat_IMG} from "../utils/constants"
import UserContext from "../utils/UserContext";
import { useContext } from "react";

const RestCard = (props) => {
  const restaurant = props.restaurant;
  const {loginName} = useContext(UserContext);

  return (
    <div data-testid="restcard" className="w-[220px] m-4 px-4 bg-gray-200 hover:bg-gray-300 rounded-lg">
      <img className=" p-2 h-[250px] rounded-xl"
        src={
          CDN_SRC +
           restaurant.info.cloudinaryImageId
        }
      ></img>
      <h3 className="font-bold text-2l py-4">{restaurant.info.name}</h3>
      <div style={{display:"flex", justifyContent:"space-between", border:"0px"}}>
        <h4 style={{display:"flex"}}>{restaurant.info.avgRating} <img src={Rat_IMG}></img></h4>
        <h4>{restaurant.info.totalRatingsString}</h4>
      </div>
      <h4 className="font-extralight py-4">{restaurant.info.cuisines.join(", ")}</h4>
      <h6 className="font-serif text-green-800 py-1">{restaurant.info.costForTwo}</h6>
      <h6>{loginName}</h6>
    </div>
  );
};

//Higher order components also called as puure function
//Funtion take component and return enhanced component wihtout changing the original behaviour

export const withVeeganLable = (RestCard) => {
  return(props)=>{
    return(
    <div>
      <label className="bg-green-700 text-white text-lg m-2 p-2 rounded-lg absolute">Veegan</label>
      <RestCard  {...props}/>
    </div>
    );
  };
};

export default RestCard