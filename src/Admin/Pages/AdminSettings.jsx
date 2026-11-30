import React, { useEffect, useState } from 'react'
import AdminHeader from '../../Admin/components/AdminHeader'
import AdminSidebar from '../../Admin/components/AdminSidebar'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { FaPen } from 'react-icons/fa'
import axiosInstance from '../../api/axiosInstance'
import { adminUpdateAPI } from '../../Services/allApi'





function AdminSettings() {



  const [adminDetails, setAdminDetails] = useState({
    profilePic: "", username: "", password: "", cPassword: "", role: "", id: ""
  })

   console.log(adminDetails);


  const [existingPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [imgType, setImgType] = useState(false)
  const [passwordMatch, setPasswordMatch] = useState(true)
  const navigate = useNavigate()


  useEffect(() => {
      if (sessionStorage.getItem("user")) {
        const user = JSON.parse(sessionStorage.getItem("user"))
        setAdminDetails({ ...adminDetails, username: user.username, role: user.role, id: user._id })
        setExistingPicture(user.profilePic)
      }
  
    }, [])


  const handleFileUpload = (e) => {
    console.log(e.target.files[0]);
    const imgFile = e.target.files[0]
    if (imgFile.type.startsWith('image/')) {
      setAdminDetails({ ...adminDetails, profilePic: e.target.files[0] })
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImgType(true)
    } else {
      setImgType(false)
    }

  }

  const checkPassword = (data) => {
    setAdminDetails({ ...adminDetails, cPassword: data })
    adminDetails.password == data ? setPasswordMatch(true) : setPasswordMatch(false)

  }


  //resetform : working of reset button in the edit profile page 
  const handleResetForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setAdminDetails({ ...adminDetails, username: user.username, role: user.role, id: user._id, password: "", cPassword: "", profilePic: "" })
    setExistingPicture(user.profilePic)
    setPreview("")
    setImgType(false)
    setPasswordMatch(true)
  }

  //updateProfile
  const handleUpdateProfile = async () => {
    const { username, password, cPassword, profilePic,role, id } = adminDetails
    if (!username || !password || !cPassword) {
      toast.info("Please fill missing fields")
    } else if (passwordMatch) {
      const reqBody = new FormData()
      for (let key in adminDetails) {
        if (key != "profilePic") {
          reqBody.append(key, adminDetails[key])
        } else {
          preview ? reqBody.append("profilePic", profilePic) : reqBody.append("profilePic", existingPicture)
        }
      }

      //api call
      const result = await adminUpdateAPI(id, reqBody)
      console.log(result);
      if (result.status == 200) {
        toast.success("Admin profile updated")
        setTimeout(() => {
          sessionStorage.clear()
          navigate('/login')
        }, 2500)
      }


    }
  }



  return (
    <div>
      <AdminHeader />

      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl font-bold text-center mb-10'>Settings</h1>
          <div className='md:grid grid-cols-2 items-center gap-10 ' >

            {/* text part */}

            <div>
              <h2 className='text-xl mb-5 font-bold '>Welcome, Admin 👋</h2>
              <p className='text-justify'>
                This is your personal administration space where you can manage your account details, system preferences, and platform roles with ease. From here, you can update essential information such as your username, password, contact details, and notification preferences — ensuring your access remains secure and personalized.
              </p>
              <h4 className='text-lg my-5 font-medium'>
                🔧 What You Can Manage in This Section:
              </h4>
              <ul>
                <li>✏️ Update personal details (name, email, role, profile picture)</li>
                <li>🔐 Change or reset your password</li>
                <li>📢 Configure notification and alert preferences</li>
                <li>👥 Manage permissions based on assigned access level</li>
                <li>🧩 Customize dashboard visibility and layout</li>
              </ul>
              <p className='my-5 text-justify'>
                Your profile settings help ensure your administrative tools work the way you need them to — securely, efficiently, and with complete control. Thank you for keeping the platform organized and running smoothly. Continue managing, updating, and improving the system — one step at a time. 🚀📚
              </p>
            </div>





            {/* Edit form */}


            <div className='bg-blue-100 p-2 h-[520px] w-[500px]'>
              <div className='flex justify-center items-center flex-col my-5' style={{marginTop:'50px'}}>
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

                <button className='absolute top-[380px] left-[1190px] bg-black text-white p-2 rounded-full z-10' ><FaPen /></button>
              </label>

              {!imgType && <div className='mt-5 text-yellow-500 text-sm'>*Only accept image file</div>}
              {/* username */}
              <div className='mt-10 mb-3 w-full px-5'>
                <input type="text" value={adminDetails.username} onChange={e => setAdminDetails({ ...adminDetails, username: e.target.value })} placeholder='Username' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* new password */}
              <div className='mb-3 w-full px-5'>
                <input type="password" value={adminDetails.password} onChange={e => setAdminDetails({ ...adminDetails, password: e.target.value })} placeholder='New Password' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* confirm password */}
              <div className='mb-3 w-full px-5'>
                <input type="password" value={adminDetails.cPassword} onChange={e => checkPassword(e.target.value)} placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {!passwordMatch && <div className='mb-3 text-yellow-500 text-sm'>*Password and confirm password must be same</div>}
              {/* reset & update button */}
              <div className='flex justify-end w-full px-5 mt-5'>
                <button className='bg-yellow-600 text-white py-2 px-3 rounded' onClick={handleResetForm}>RESET</button>
                <button className='bg-green-600 text-white py-2 px-3 rounded ms-5' onClick={handleUpdateProfile}>UPDATE</button>
              </div>
            </div>
            </div>



          </div>
        </div>
      </div>

      {/* toaster */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  )
}

export default AdminSettings
