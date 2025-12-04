import { createContext } from "react";

const UserContext = createContext({
    loginName : "Default User"
});

export default UserContext;