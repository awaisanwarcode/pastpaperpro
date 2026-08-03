import { createContext, useEffect, useState } from "react";
import { isUserLoggedIn } from "../ApiCalls/api_call";

export const appContext = createContext();

export const AppContextProvider = ({ children }) => {
    let [isLoggedIn, setIsLoggedIn] = useState(false);
    useEffect(() => {
        isUserLoggedIn(setIsLoggedIn);
    }, []);

    let data = {
        isLoggedIn,
        setIsLoggedIn
    }

    return (
        <appContext.Provider value={data}>
            {children}
        </appContext.Provider>
    )
}

