import {createContext, useContext, useState, useEffect} from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({children}) =>{
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
    const fetchCurrentUser = async() =>{
        try{
            const res = await api.get("/users/current-user");
            setUser(res.data.data);
        }
        catch{
            setUser(null);
        }
        finally{
            setLoading(null);
        }
    };
    fetchCurrentUser();
    },[]);

    const login = async(credentials)=>{
        const res = await api.post("/users/login", credentials);
        setUser(res.data.data.user);
        return res.data;
    };

    const register = async(formData)=>{
        const res = await api.post("/users/register", formData, {
            headers: {"Content_Type" : "multipart/form-data"},
        });
        return res.data;
    };

    const logout = async()=>{
        await api.post("/users/logout");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{user, setUser, loading, login, register, logout}}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);