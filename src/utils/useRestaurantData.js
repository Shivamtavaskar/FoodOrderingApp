import { useEffect, useState } from "react";
import { RES_URL } from "./constants";


const useRestaurantData = (resId) => {
   
    const [resData, setResData] = useState();

    const fetchdata = async () => {
        const data = await fetch(
            RES_URL + resId
        )

        const info = await data.json();
        setResData(info);
    }

    useEffect(()=>{
        fetchdata()
    },[])

    return resData;
}

export default useRestaurantData;