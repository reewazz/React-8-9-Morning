import { createContext, useEffect, useState } from "react";


const AuthContext = createContext()

export const AuthProvider = ({children}) => {


    const [email,setEmail] = useState(null)
  

    useEffect(()=> {

            const emailfromlocalstorage = localStorage.getItem("email")
            setEmail(emailfromlocalstorage)
    },[])


    return (
        <AuthContext.Provider value={{email,setEmail,name}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext