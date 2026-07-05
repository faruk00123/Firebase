import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import PrivateRoutes from './routes/PrivateRoutes.jsx'
import Bloges from './components/Bloges.jsx'
import Profile from './components/Profile.jsx'
import UpdateProfile from './components/UpdateProfile.jsx'
import UpdatePassword from './components/UpdatePassword.jsx'
import SendPasswordResetEmail from './components/SendPasswordResetEmail.jsx'
import SendSignlnLink from './components/SendSignlnLink.jsx'
import FinishSignup from './components/FinishSignup.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/finish-signup' element={<FinishSignup/>}/>
      <Route path='/dashboard' element={<PrivateRoutes><Dashboard/></PrivateRoutes>}/>
      <Route path='/bloges' element={<PrivateRoutes><Bloges/></PrivateRoutes>}/>
      <Route path='/user-profile' element={<PrivateRoutes><Profile/></PrivateRoutes>}/>
      <Route path='/update-profile' element={<PrivateRoutes><UpdateProfile/></PrivateRoutes>}/>
      <Route path='/update-password' element={<PrivateRoutes><UpdatePassword/></PrivateRoutes>}/>
      <Route path='/sent-password-email' element={<PrivateRoutes><SendPasswordResetEmail/></PrivateRoutes>}/>
      <Route path='/sent-link-login' element={<PrivateRoutes><SendSignlnLink/></PrivateRoutes>}/>
    </Routes>
  </BrowserRouter>
  </AuthProvider>
)
