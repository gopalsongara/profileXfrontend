import { children } from "react";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";





const Protected = ({children})=>{

    const {user,loading} = useAuth()

    if(loading){
      return <div className='flex justify-center items-center mt-10 text-2xl'>Loading...</div>
    }
    
    
    if(!user){
      
      return <Navigate to = {"/login"} />



    }

    return children

}


  export default  Protected