import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../auth.context";
import { registerUser, loginUser, logoutUser, getme } from "../services/auth.api"



export const useAuth = () => {


    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context




    const handlelogin = async ({ email, password }) => {
        setLoading(true)
      try{  const data = await loginUser({ email, password })

             console.log(data)
        setUser(data.user) }
        catch(err){
            console.log(err)
        }
       
       finally{
        setLoading(false)
    }


}
    const handleregister = async ({ username, email, password }) => {
        setLoading(true)
        try{
            const data = await registerUser({ username, email, password })
            setUser(data.user)
            console.log(data)
        } catch(err){
            console.log(err)
        } finally{
            setLoading(false)
        }

    }


    const handlelogout = async () => {
        setLoading(true)
        const data = await logoutUser()
        setUser(null)
        setLoading(false)
    }



    useEffect(() => {
        const fetchUser = async () => {  
             setLoading(true)
            try {
                const data = await getme()
                setUser(data.user)
            }
            catch (err) {
                console.log(err)
            }
            finally {
                setLoading(false)
            }
        }
        fetchUser()



        }, [])
        


    return {
        user,
        loading,
        handlelogin,
        handleregister,
        handlelogout,
        
    }

}