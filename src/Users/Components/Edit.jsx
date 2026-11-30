import React, { useState } from 'react'
import { useEffect } from 'react'
import { FaPen } from 'react-icons/fa'
import { FaX } from 'react-icons/fa6'
import axiosInstance from '../../api/axiosInstance'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { userUpdateAPI } from '../../Services/allApi'


function Edit() {
  const [offCanvas, setoffCanvas] = useState(false)
  const [userDetails, setUserDetails] = useState({
    profilePic: "", username: "", password: "", cPassword: "", bio: "", role: "", id: ""
  })

 // console.log(userDetails);
  

  const [existingPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [imgType, setImgType] = useState(false)
  const [passwordMatch, setPasswordMatch] = useState(true)
  const navigate = useNavigate()


  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({ ...userDetails, username: user.username, bio: user.bio, role: user.role, id: user._id })
      setExistingPicture(user.profilePic)
    }

  }, [])

  // console.log(userDetails);
  // console.log(existingPicture);

  const handleFileUpload = (e) => {
    console.log(e.target.files[0]);
    const imgFile = e.target.files[0]
    if (imgFile.type.startsWith('image/')) {
      setUserDetails({ ...userDetails, profilePic: e.target.files[0] })
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImgType(true)
    } else {
      setImgType(false)
    }

  }

  const checkPassword = (data) => {
    setUserDetails({ ...userDetails, cPassword: data })
    userDetails.password == data ? setPasswordMatch(true) : setPasswordMatch(false)

  }


  //resetform : working of reset button in the edit profile page 
  const handleResetForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({ ...userDetails, username: user.username, bio: user.bio, role: user.role, id: user._id, password: "", cPassword: "", profilePic: "" })
    setExistingPicture(user.profilePic)
    setPreview("")
    setImgType(false)
    setPasswordMatch(true)
  }

  //updateProfile
  const handleUpdateProfile = async() =>{
    const{ username,password,cPassword,profilePic,bio,role,id}=userDetails
    if(!username || !password || !cPassword ||!bio){
      toast.info("Please fill missing fields")
    }else if(passwordMatch){
      const reqBody = new FormData()
      for(let key in userDetails){
        if(key != "profilePic"){
          reqBody.append(key,userDetails[key])
        }else{
          preview?reqBody.append("profilePic",profilePic):reqBody.append("profilePic",existingPicture)
        }
      }

      //api call
      const result = await userUpdateAPI(id,reqBody)
      console.log(result);
      if(result.status==200){
        toast.success("User profile updated")
        setTimeout(()=>{
          sessionStorage.clear()
          navigate('/login')
        },2500)
      }
      

    }
  }




  return (
    <>

      <button onClick={() => setoffCanvas(true)} className='bg-black text-white p-2 flex items-center rounded border hover:bg-white hover:text-black'><FaPen className='me-2' />Edit</button>

      {offCanvas && <div>
        <div className='fixed inset-0 bg-gray-500/75 w-full h-full'></div>
        <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
          {/* head */}
          <div className='bg-black text-white px-3 py-4 flex justify-between text-2xl'>
            <h1>Update User Profile</h1>
            <FaX onClick={() => setoffCanvas(false)} />
          </div>

          {/* body */}
          <div className='flex justify-center items-center flex-col my-5'>
            {/* edit picture */}
            <label htmlFor="userProfile">
              <input onChange={e => handleFileUpload(e)} type="file" id='userProfile' hidden />

              {
                existingPicture == "" ? <img src={preview ? preview : "/profile.1.png"} alt="user" style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52' />
                  :
                  existingPicture.startsWith("https://lh3.googleusercontent.com/") ? <img src={preview ? preview : existingPicture} alt="user" style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52' />
                    :
                    <img src={preview ? preview : `${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="user" style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52' />
              }

              <button className='bg-black btn text-white px-3 py-2 rounded z-53 fixed' style={{ marginLeft: '50px', marginTop: '-15px' }}><FaPen /></button>
            </label>

            {!imgType && <div className='mt-5 text-yellow-500 text-sm'>*Only accept image file</div>}
            {/* username */}
            <div className='mt-10 mb-3 w-full px-5'>
              <input type="text" value={userDetails.username} onChange={e => setUserDetails({ ...userDetails, username: e.target.value })} placeholder='Username' className='w-full border border-gray-300 rounded p-2' />
            </div>
            {/* new password */}
            <div className='mb-3 w-full px-5'>
              <input type="password" value={userDetails.password} onChange={e => setUserDetails({ ...userDetails, password: e.target.value })} placeholder='New Password' className='w-full border border-gray-300 rounded p-2' />
            </div>
            {/* confirm password */}
            <div className='mb-3 w-full px-5'>
              <input type="password" value={userDetails.cPassword} onChange={e => checkPassword(e.target.value)} placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' />
            </div>
            {!passwordMatch && <div className='mb-3 text-yellow-500 text-sm'>*Password and confirm password must be same</div>}
            {/* bio */}
            <div className='mb-3 w-full px-5'>
              <input type="text" value={userDetails.bio} onChange={e => setUserDetails({ ...userDetails, bio: e.target.value })} placeholder='Bio' className='w-full border border-gray-300 rounded p-2' />
            </div>
            {/* reset & update button */}
            <div className='flex justify-end w-full px-5 mt-5'>
              <button className='bg-yellow-600 text-white py-2 px-3 rounded' onClick={handleResetForm}>RESET</button>
              <button className='bg-green-600 text-white py-2 px-3 rounded ms-5' onClick={handleUpdateProfile}>UPDATE</button>
            </div>
          </div>
        </div>
      </div>}

      {/* toaster */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />


    </>
  )
}

export default Edit
