import { useState } from 'react'
import './App.css'
import { RouterProvider } from 'react-router'
import { router } from './routes/app.route.jsx'
import { AuthProvider } from './features/auth/auth.context.jsx'
import { InterviewProvider } from './features/interview/services/interview.context.jsx'


function App() {


  return (

     <InterviewProvider>
     <AuthProvider>
      
      <RouterProvider router={router}/>

      </AuthProvider>
      </InterviewProvider>
  )
}

export default App
