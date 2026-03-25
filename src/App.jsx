import React from 'react'
import Home from './Pages/Home'
import CustomUser from './Pages/CustomUser'
import { Route, Routes } from 'react-router-dom'
import SignIn from './Pages/SignIn'
import SignUp from './Pages/SignUp'
import Dashboard from './Pages/Dashboard'
import BrowseChallenge from './Pages/BrowseChallenge'
import UserChallenges from './Pages/UserChallenges'
import ProtectedRoutes from "./Components/ProtectedRoutes";


function App() {
  return (
    <div className=''>
      <Routes>
        <Route path='/' element ={<Home />} />
        <Route path='/customUser' element={<CustomUser />} />
        <Route path='/signin' element={<SignIn />} />
        <Route path='/signup' element={<SignUp />} />
        <Route element={<ProtectedRoutes />}>
        <Route path='/dashboard/:id' element={<Dashboard />} />
        <Route path='/browseChallenge' element={<BrowseChallenge />} />
        <Route path ='/userChallenge/:userid' element={<UserChallenges />} />
        </Route>
      </Routes>
      {/* <Dashboard /> */}
    </div>
  )
}

export default App