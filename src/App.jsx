import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Auth from './Pages/Auth'
import Products from './Pages/Products'
import ViewProduct from './Pages/ViewProduct'
import UserProfile from './Pages/UserProfile'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth />} />
        <Route path='/products' element={<Products />} />
        <Route path='/viewproduct' element={<ViewProduct />} />
        <Route path='/userprofile' element={<UserProfile />} />
      </Routes>
    </>
  )
}

export default App
