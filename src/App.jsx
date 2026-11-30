
import './App.css'
import { useContext, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { routeGuardContext } from './contextAPI/RouteGuard'

//users
import Home from './Users/Pages/Home'
import Contact from './Users/Pages/Contact'
import Books from './Users/Pages/Books'
import View from './Users/Pages/View'
import Profile from './Users/Pages/Profile'
import PaymentSuccess from './Users/Pages/PaymentSuccess'
import PaymentError from './Users/Pages/PaymentError'

//admin
import AdminDashboard from './Admin/Pages/AdminDashboard'
import AdminResource from './Admin/Pages/AdminResource'
import AdminSettings from './Admin/Pages/AdminSettings'

//guest users
import Auth from './Pages/Auth'
import Pnf from './Pages/Pnf'
import Preloader from './Components/Preloader'




function App() {

  const [isLoading, setIsloading] = useState(true)
  const { role } = useContext(routeGuardContext)

  setTimeout(() => {
    setIsloading(false)
  }, 3000);

  return (
    <>
      <Routes>
        <Route path='/' element={isLoading ? <Preloader /> : <Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/books' element={<Books />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister />} />

        {
          role == "user" &&
          <>
            <Route path='/profile/:id' element={<Profile />} />
            <Route path='/books/:id' element={<View />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
            <Route path='/payment-error' element={<PaymentError />} />
          </>
        }

        {
          role == "admin" &&
          <>
            <Route path='/admin/dashboard' element={isLoading ? <Preloader /> : <AdminDashboard />} />
            <Route path='/admin/resources' element={<AdminResource />} />
            <Route path='/admin/settings' element={<AdminSettings />} />
          </>
        }


      </Routes>
    </>
  )
}

export default App
