import { createContext } from "react";


const UserContext = createContext({
    user :{
       name : "demo",
       email : "demo@gamil.com"
    }
})

export default UserContext;