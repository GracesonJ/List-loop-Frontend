import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Auth from './Pages/Auth'
import Products from './Pages/Products'
import ViewProduct from './Pages/ViewProduct'
import UserProfile from './Pages/UserProfile'
import Header from './Components/Header'
import PageNotFound from './Pages/PageNotFound'
import Footer from './Components/Footer'
import AdminHome from './Admin/Pages/AdminHome'
import AdminSettings from './Admin/Pages/AdminSettings'
import ManageProducts from './Admin/Pages/ManageProducts'
import ManageUsers from './Admin/Pages/ManageUsers'
import ViewProductsDetails from './Admin/Pages/ViewProductsDetails'
import ViewUser from './Admin/Pages/ViewUser'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth />} />
        <Route path='/products' element={<Products />} />
        <Route path='/viewproduct' element={<ViewProduct />} />
        <Route path='/userprofile' element={<UserProfile />} />
        <Route path='/admin/home' element={<AdminHome />} />
        <Route path='/admin/settings' element={<AdminSettings />} />
        <Route path='/admin/manageproducts' element={<ManageProducts />} />
        <Route path='/admin/manageusers' element={<ManageUsers />} />
        <Route path='/admin/viewproduct' element={<ViewProductsDetails />} />
        <Route path='/admin/viewuser' element={<ViewUser />} />
        <Route path='*' element={<PageNotFound />} />

      </Routes>
      <Footer />
    </>
  )
}

export default App
