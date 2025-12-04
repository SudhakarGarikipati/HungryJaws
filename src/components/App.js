import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router";
import UserContext from "../utils/UserContext";
import { useEffect, useState } from "react";
// Once the store is created, we can make it available to our React components by putting a React-Redux <Provider>
// around our application in src/index.js. Import the Redux store we just created, put a <Provider> around your <App>, 
// and pass the store as a prop:
import { Provider } from "react-redux";
import { store } from "../utils/Data/store";

const App = () => {
  const [userName, setUserName] = useState();

  useEffect(() => {
    const data = {
      name: "Sudhakar Garikipati",
    };
    setUserName(data.name);
  }, []);

  return (
    <div className="app">
      <Provider store={store}>
        <UserContext.Provider value={{ loginName: userName, setUserName }}>
          <Header />
          <Outlet />
          <Footer />
        </UserContext.Provider>
      </Provider>
    </div>
  );
};

export default App;
