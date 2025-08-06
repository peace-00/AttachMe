import { jwtDecode } from "jwt-decode";
import { createContext, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext=createContext()
const AuthProvider=({children})=>{
    const navigate=useNavigate()

    // initialize state from local storage
    const [token,setToken]=useState(()=>localStorage.getItem('token')|| '')
    const [user, setUser] = useState(() => {
  try {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (err) {
    console.error("Failed to parse user from localStorage:", err);
    return null;
  }
});


    // Logout 
    const logout=useCallback(()=>{
        localStorage.clear()
        setToken('')
        setUser(null)
        navigate('/login')
    },[navigate])

    useEffect(()=>{
        if (token) {
            try {
                const decoded=jwtDecode(token);
                const isExpired=decoded.exp*1000 <Date.now()
                if (isExpired) {
                    logout()                    
                }
            } catch (error) {
                logout()
            }
        }
    },[token,logout])

    // return 
    return(
        <AuthContext.Provider value={{token,user,logout,setToken,setUser}}>
            {children}
        </AuthContext.Provider>
    )
}
export{AuthContext,AuthProvider}