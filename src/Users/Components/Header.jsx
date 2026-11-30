import React, { useContext, useEffect, useState } from 'react'
import { FaInstagram, FaPowerOff } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { FaBars } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import { routeGuardContext } from '../../contextAPI/RouteGuard';





function Header() {

  const [toggle, setToggle] = useState(false)
  const [dropDown, setDropDown] = useState(false)
  const [token, setToken] = useState("")
  const[dp,setDp]=useState("")
  const [userId,setUserId]=useState("")
  const { role, setRole, authorisedUser, setAuthorisedUser } = useContext(routeGuardContext)

  const navigate = useNavigate()

  //console.log(dp);
  

  useEffect(()=>{
    if(sessionStorage.getItem("token")&& sessionStorage.getItem("user")){
      const userToken = sessionStorage.getItem("token")
      const user = JSON.parse(sessionStorage.getItem("user"))
     // console.log(user);
      
      setToken(userToken)
      setDp(user.profilePic)
      setUserId(user._id)

    }
  },[token])

  const logOut = () => {
    sessionStorage.clear()
    setAuthorisedUser(false)
    setToggle(false)
    setToken("")
    setDp("")
    setDropDown(false)
    navigate('/')
  }

  return (
    <div>

      {/* Header top part */}
      <div className='grid grid-cols-3 p-3'>

        {/* logo */}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn0f_yoYOaW9-i7OabFWsnIOKOubu4HcfD1MisABWjQ0oCEmVBND_7JP4&s=10" alt="logo" />
          <h1 className='text-2xl font-bold ms-2 md:hidden'>BOOKSTORE</h1>
        </div>

        {/* title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-3xl font-bold'>BOOK STORE</h1>
        </div>

        {/* login */}
        <div className='md:flex items-center justify-end hidden'>
          <FaInstagram />
          <FaXTwitter className='mx-1' />
          <FaFacebookSquare />

          {/* Login link/profile icon block */}

          {!token ? <Link to={'/login'} className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white'><FaUser className='me-1' />Login</Link>
            :

            <div>
              {/* profile icon*/}
              <button onClick={()=>setDropDown(!dropDown)} className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
                <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} src={dp==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":dp.startsWith("https://lh3.googleusercontent.com/")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile" />
              </button>



              {/* dropdown menu */}
              {dropDown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 focus:outline-hidden'>

                {/* profile link */}
                <Link to={`profile/${userId}`} className='flex items-center text-grey-600 text-sm px-3 py-2'><FaGear className='me-1' />Profile</Link>

                {/* logout button */}
                <button onClick={logOut} className='flex items-center text-grey-600 text-sm px-3 py-2'><FaPowerOff className='me-1' />Logout</button>
              </div>}
            </div>}

        </div>

      </div>


      {/* Navigation part */}
      <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>

        {/* menu and login @ small screen */}
        <div className='flex justify-between items-center text-2xl pb-2 md:pb-0 md:hidden'>
          <button onClick={()=> setToggle(!toggle)}><FaBars /></button>

          {/* login link / profile icon block */}
          {!token ? <Link to={'/login'} className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white'><FaUser className='me-1' />Login</Link>
            :

            <div>
              {/* profile icon*/}
              <button  className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
                <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} src={dp==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":dp.startsWith("https://lh3.googleusercontent.com/")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="" />
              </button>



              {/* dropdown menu */}
              {dropDown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 focus:outline-hidden'>

                {/* profile link */}
                <Link to={`profile/${userId}`} className='flex items-center text-grey-600 text-sm px-3 py-2'><FaGear className='me-1' />Profile</Link>

                {/* logout button */}
                <button onClick={logOut} className='flex items-center text-grey-600 text-sm px-3 py-2'><FaPowerOff className='me-1' />Logout</button>
              </div>}
            </div>}
        </div>

        <ul className={toggle?'flex flex-col':'md:flex hidden'}>
          <li><Link to={'/'} className='md:mx-4 mt-2 md:mt-0'>HOME</Link></li>
          <li><Link to={'/books'} className='md:mx-4 mt-2 md:mt-0'>BOOKS</Link></li>
          <li><Link to={'/contact'} className='md:mx-4 mt-2 md:mt-0'>CONTACT</Link></li>
        </ul>

      </nav>
    </div>






  )
}

export default Header
