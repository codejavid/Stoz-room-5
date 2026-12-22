import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const useAuth = () => {

    const context = useContext(AuthContext);

    if(!context){
        throw new Error("useAuth needed");
    }

    return context;

}

export const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const register = async(name, email, password) => {

       try{

        const { data } = await api.post("/auth/register", {name, email, password});

        localStorage.setItem("token", data.token);

        return {success:true, data};
         
       }catch(error){
        return {success:false, error:error}
       }

    }


    const value = {
        user,
        loading,
        register
    }

    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )

}

