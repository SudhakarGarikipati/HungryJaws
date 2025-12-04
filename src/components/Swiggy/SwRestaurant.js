import { useEffect } from "react";

const SwRestaurant = () => {
  //       "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9352403&lng=77.624532&restaurantId=534235&catalog_qa=undefined&submitAction=ENTER"

  useEffect(() => {
    fetchMenu();
  }, []);

  // const fetchMenu = async () => {
  //   //await console.log("Hi");
  //   for (let i = 0; i < 3; i++) {
  //     const data = await fetch(
  //       "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9352403&lng=77.624532&restaurantId=534235&catalog_qa=undefined&submitAction=ENTER", [{mode: 'cors'}]
  //     );
  //     console.log(data);
  //     if (data.status === 202) {
  //       continue;
  //     }
  //     const json = await data.text();
  //     console.log(json);
  //   }
  // };

  const fetchMenu = async () => {
    const resp = await fetch(
      "https://namastedev.com/api/v1/listRestaurantMenu/123456"
      //"https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9352403&lng=77.624532&restaurantId=534235&catalog_qa=undefined&submitAction=ENTER"
    )
    const json  = await resp.json();
    console.log(json);
  };

  return (
    <div>
      <h1>Name of the Restaurant</h1>
      <h2>Menu</h2>
      <ul>
        <li>Biryani</li>
        <li>Thali</li>
        <li>Juice</li>
        <li>Drinks</li>
      </ul>
    </div>
  );
};

export default SwRestaurant;
