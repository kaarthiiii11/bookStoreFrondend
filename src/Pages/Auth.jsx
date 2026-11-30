import React, { useContext, useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { ToastContainer, toast } from 'react-toastify';
import { googleLoginAPI, loginAPI, registerAPI } from '../Services/allApi';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { routeGuardContext } from '../contextAPI/RouteGuard';


function Auth({ insideRegister }) {

  const navigate = useNavigate()
  const [toggledPassword, setToggledPassword] = useState(false)
  const { role, setRole, authorisedUser, setAuthorisedUser } = useContext(routeGuardContext)

  const formik = useFormik({
    initialValues: {
      username: "demo",
      email: "",
      password: ""
    },

    validationSchema: Yup.object({
      username: Yup.string().min(3, "Must be atleast 3 characters").required("username required"),
      email: Yup.string().email("invalid email").required("email required"),
      password: Yup.string().required("invalid password")
    }),

    onSubmit: (values, { resetForm }) => {
      console.log(values);
      if (insideRegister) {
        console.log("Register api");
        handleRegister(values)
      } else {
        console.log("login api");
        handleLogin(values)
      }
      resetForm()
    }

  })


  const handleRegister = async (userData) => {
    const result = await registerAPI(userData)
    console.log(result);
    if (result.status == 201) {
      toast.success("Registration Succesfull")
      navigate('/login')
    } else {
      toast.error(result.response)
    }
  }


  const handleLogin = async (userData) => {
    const result = await loginAPI(userData)
    console.log(result);
    if (result.status == 200) {
      toast.success("Login Succesfull")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user", JSON.stringify(result.data.user))
      setAuthorisedUser(true)

      if (result.data.user.role == "admin") {
        navigate('/admin/dashboard')
        setRole("admin")
      } else {
        navigate('/')
        setRole("user")
      }
    } else {
      toast.error(result.response)
    }

  }


  const handleGoogleLogin = async (credentialResponse) => {
    console.log('Inside Google Login');
    console.log(credentialResponse);
    const { email, name, picture } = jwtDecode(credentialResponse.credential)
    console.log(email, name, picture);

    //API call
    const result = await googleLoginAPI({ email, username: name, password: "googlePassword", picture })
    console.log(result);
    if (result.status == 200) {
      toast.success("Login Succesfull")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user", JSON.stringify(result.data.user))
      setAuthorisedUser(true)

      if (result.data.user.role == "admin") {
        navigate('/admin/dashboard')
        setRole("admin")
      } else {
        navigate('/')
        setRole("user")
      }

    }

  }

  return (
    <>

      <div className='w-full min-h-screen flex justify-center items-center bg-[url(/landing.jpg)] bg-cover bg-center text-white'>
        <div className='p-10'>
          <h1 className='text-center font-bold text-3xl'>BOOK STORE</h1>
          <div style={{ width: '400px' }} className='bg-black text-white p-5 flex justify-center items-center flex-col my-5'>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%' }} className='border mb-5 flex justify-center items-center'>
              <FaUser className='text-3xl' />
            </div>
            <h1 className='text-2xl'>{insideRegister ? 'Register' : 'Login'}</h1>
            <form className='my-5 w-full' onSubmit={formik.handleSubmit}>

              {/* username */}
              {insideRegister && <>
                <input type="text" name="username" value={formik.values.username} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mt-5 mb-3 text-black' placeholder='Username' />
                <div className="mb-3 text-xs text-yellow-400">{formik.errors.username}</div>
              </>}

              {/* email */}
              <input type="text" name='email' value={formik.values.email} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mb-3 text-black' placeholder='E-mail' />
              <div className="mb-3 text-xs text-yellow-400">{formik.errors.email}</div>

              {/* password */}
              <div className='flex items-center '>
                <input name="password" value={formik.values.password} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mb-3 text-black' placeholder='Password' type={toggledPassword ? "text" : "password"} />

                {toggledPassword ?

                  <FaEyeSlash onClick={() => setToggledPassword(!toggledPassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '-20px', marginLeft: '-30px' }} />
                  :
                  <FaEye onClick={() => setToggledPassword(!toggledPassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '-20px', marginLeft: '-30px' }} />

                }

              </div>
              <div className="mb-3 text-xs text-yellow-400">{formik.errors.password}</div>

              {/* forgot password */}
              <div className='flex justify-between mb-5'>
                <p className='text-xs text-orange-300'>*Never Share Your password With others.</p>
                {!insideRegister && <button className='text-xs underline '>Forgot Password</button>}
              </div>

              {/* login/register btn */}
              <div className='text-center'>
                {insideRegister ? <button type='submit' className='bg-green-700 p-2 w-full rounded'>Regiter</button>
                  :
                  <button type='submit' className='bg-green-700 p-2 w-full rounded'>Login</button>}
              </div>

              {/* google authentication */}
              {!insideRegister && <div className='my-5 text-center'>
                <p>---------------------------or---------------------------</p>
                <div className='mt-2 flex justify-center items-center w-full'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      handleGoogleLogin(credentialResponse);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />;
                </div>
              </div>}

              {/* new/ already exist user */}
              <div className='my-5 text-center'>

                {insideRegister ? <p className='text-blue-500'>Existing user? <Link to={'/login'} className='underline ms-5'>Login</Link></p>
                  :
                  <p className='text-blue-500'>New user? <Link to={'/register'} className='underline ms-5'>Register</Link></p>}
              </div>


            </form>
          </div>
        </div>

        {/* toaster */}
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />



      </div>

    </>
  )
}

export default Auth
