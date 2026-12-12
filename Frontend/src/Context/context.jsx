import { createContext, useEffect, useState } from "react";
import { isUserLoggedIn } from "../ApiCalls/api_call";

export const appContext = createContext();

export const AppContextProvider = ({ children }) => {
    let [isLoggedIn, setIsLoggedIn] = useState(false);
    let [role, setRole] = useState(null);
    useEffect(() => {
        isUserLoggedIn(setIsLoggedIn, setRole);
    }, []);

    let data = {
        isLoggedIn,
        setIsLoggedIn,
        role,
        setRole
    }

    return (
        <appContext.Provider value={data}>
            {children}
        </appContext.Provider>
    )
}

