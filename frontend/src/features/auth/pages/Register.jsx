
import { Mail, Lock,ShieldUser } from "lucide-react"
import { useNavigate, Link} from 'react-router'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'



const Register = () => {
   const {handleregister, loading} = useAuth()
   const navigate = useNavigate()

   const [email, setEmail] = useState("")
   const [password, setPassword] = useState("")
   const [username, setUsername] = useState("")

  const   handlesubmit = async (e) => {
    
    e.preventDefault();

    await handleregister({username, email, password})
    navigate("/login")
    
}


   if(loading){
    return <div className='flex justify-center items-center mt-10 text-2xl'>Loading...</div>
   }

  

return (
    <main className="h-screen flex items-center justify-center bg-black">
   
         <div className="w-[400px] bg-[#0f0f0f] p-8 rounded-2xl shadow-xl border border-gray-800">
   
           {/* Logo */}
           <div className="flex justify-center mb-6">
             <div className="bg-gray-900 p-3 rounded-xl">
               <div className="w-6 h-6 border-4 border-blue-500 rounded-full"></div>
             </div>
           </div>
   
           {/* Title */}
           <h1 className="text-white text-2xl font-semibold text-center">
             Welcome Back
           </h1>
   
           <p className="text-gray-400 text-sm text-center mt-2">
             Do you have an account? 
             <span className="text-white cursor-pointer ml-1">
               <Link to="/login">Login</Link>
             </span>
           </p>
   
           {/* Form */}
           <form onSubmit={handlesubmit} className="mt-6 flex flex-col gap-4">
{/*       {username} */}


  <div className="flex items-center bg-black border border-gray-700 rounded-lg px-3">
               <ShieldUser size={18} className="text-gray-400"/>
               <input onChange={(e) =>{
               
               setUsername(e.target.value)}}
                 type="username"
                 placeholder="username"
                 className="w-full p-3 bg-transparent outline-none text-white"
               />
             </div>





             {/* Email */}

             <div className="flex items-center bg-black border border-gray-700 rounded-lg px-3">
               <Mail size={18} className="text-gray-400"/>
               <input onChange={(e)=>{
                setEmail(e.target.value)
               }}
                 type="email"
                 placeholder="email address"
                 className="w-full p-3 bg-transparent outline-none text-white"
               />
             </div>
   
             {/* Password */}
             <div className="flex items-center bg-black border border-gray-700 rounded-lg px-3">
               <Lock size={18} className="text-gray-400"/>
               <input onChange={(e) =>{
                setPassword(e.target.value)} }
                 type="password"
                 placeholder="Password"
                 className="w-full p-3 bg-transparent outline-none text-white"
               />
             </div>
   
             {/* Login Button */}
             <button   className="bg-blue-600 cursor-pointer hover:bg-blue-700 transition p-3 rounded-lg text-white font-medium">
               Register
             </button>
   
           </form>
   
           {/* Divider */}
           <div className="flex items-center gap-3 my-6 text-gray-500 text-sm">
             <hr className="flex-1 border-gray-700"/>
             OR
             <hr className="flex-1 border-gray-700"/>
           </div>
   
           {/* Social Login */}
           <div className="grid grid-cols-3 gap-3">
   
             <button className="bg-[#1a1a1a] p-3 rounded-lg hover:bg-[#222]">
               🍎
             </button>
   
             <button className="bg-[#1a1a1a] p-3 rounded-lg hover:bg-[#222]">
               G
             </button>
   
             <button className="bg-[#1a1a1a] p-3 rounded-lg hover:bg-[#222]">
               X
             </button>
   
           </div>
   
         </div>
   
       </main>
       
       
  )
}

export default Register

