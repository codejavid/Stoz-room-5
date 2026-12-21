import { createContext, useContext, useEffect, useState } from "react";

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


    const value = {
        user:{
            name:"javid"
        }
    }

    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )

}

