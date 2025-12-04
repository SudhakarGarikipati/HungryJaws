import {CDN_SRC, Rat_IMG} from "../../utils/constants"

const SwRestCard = (props) => {
  const restaurant = props.restaurant;
  //console.log(restaurant)
  return (
    <div className="restcard">
      <img
        src={
          CDN_SRC +
           restaurant.info.cloudinaryImageId
        }
      ></img>
      <h3>{restaurant.info.name}</h3>
      <div style={{display:"flex", justifyContent:"space-between", border:"0px"}}>
        <h4 style={{display:"flex"}}>{restaurant.info.avgRating} <img src={Rat_IMG}></img></h4>
        <h4>{restaurant.info.totalRatingsString}</h4>
      </div>
      <h4>{restaurant.info.cuisines.join(", ")}</h4>
      <h6 style={{color:"green"}}>{restaurant.info.costForTwo}</h6>
    </div>
  );
};

export default SwRestCard