
import App from "./components/App";
import ReactDOM from "react-dom/client";

import AboutUs from "./components/AboutUs";
import Error from "./components/Error";
import ContactUs from "./components/ContactUs";
import { createBrowserRouter, RouterProvider } from "react-router";
import PageBody from "./components/PageBody";
import RestaurantMenu from "./components/RestaurantMenu";
import { lazy, Suspense } from "react";
import Cart from "./components/Cart";

//Chunking
//Code Splitting
//Dynamic Bundling
//Lazy loading
//On demand Loading
//Dynamic import 
    // lazy, suspense
//Lazy loading used for restaurant menu...
const RestaurantMenu = lazy(() => import("./components/RestaurantMenu"))
const AboutUs = lazy(() => import("./components/AboutUs"))

const appRouter = new createBrowserRouter([
  {
    
    path:"/",
    element:<App/>,
    children:[
        {
            path:"/",
            element: <PageBody/>
        },
        {
            path:"/aboutus",
            element:<Suspense fallback={<h1>About us loading..</h1>}> <AboutUs/> </Suspense>
        },
        {
            path:"/contactus",
            element: <ContactUs/>
        }
        ,
        {
            path:"/restaurants/:id",
            element: <Suspense fallback={<h1>Apploading soon..!</h1>}>
                <RestaurantMenu/>
            </Suspense> 
        },
        {
            path:"/cart",
            element: <Cart/>
        }
    ],
    errorElement:<Error/>
  }
 
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router= {appRouter} />);