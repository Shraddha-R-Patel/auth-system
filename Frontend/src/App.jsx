import React from 'react'
import { Routes, Route } from "react-router-dom";
import SignIn from './pages/SignIn'
import SignOut from './pages/SignOut';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword'

export const serverUrl="http://localhost:8000"

export default function App() {
  return (
   <Routes>
    
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signout" element={<SignOut />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />

    </Routes>


  )
}
