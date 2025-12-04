import { useEffect, useState } from "react";

const useNetworkConnect = () =>{

    const [isConnected, setIsConnected] = useState(true)

    useEffect(() => {
        window.addEventListener("online", ()=> 
            {
                setIsConnected(true);
            }
        )
        window.addEventListener("offline", ()=> 
            {
                setIsConnected(false);
            }
        )
    },[]);
   
    return isConnected;
}

export default useNetworkConnect;