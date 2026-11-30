import React, { useContext } from 'react'
import { FaPowerOff } from 'react-icons/fa'
import { routeGuardContext } from '../../contextAPI/RouteGuard'
import { useNavigate } from 'react-router-dom'

function AdminHeader() {



  const {role,setRole,authorisedUser,setAuthorisedUser} = useContext(routeGuardContext)
  const navigate = useNavigate()
  
   const logOut = () => {

    sessionStorage.clear()
    setAuthorisedUser(false)
    navigate('/')
  }

  return (
    <>
      {/* header top */}
      <div className='flex justify-between items-center p-3 md:px-20'>
        {/* logo */}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn0f_yoYOaW9-i7OabFWsnIOKOubu4HcfD1MisABWjQ0oCEmVBND_7JP4&s=10" alt="logo" />
          <h1 className='text-2xl font-bold ms-2 md:hidden'>BOOKSTORE</h1>
        </div>

        {/* logout */}
        <button onClick={logOut} className='flex items-center px-3 py-2 bg-black text-white rounded border border-black hover:bg-white hover:text-black'>Logout <FaPowerOff className='ms-2'/></button>
      </div>

      {/* header marquee */}
      <div className='w-full p-3 bg-black text-white'>
        <marquee>Welcome Admin, Your all set to manage and monitor the system. Let's get into Work!!!</marquee>
      </div>

    </>
  )
}

export default AdminHeader
