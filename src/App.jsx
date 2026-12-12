import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import ProductList from './pages/ProductList'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import { Provider } from 'react-redux'
import { Productstore } from './Productstore'
import Success from './pages/Success'
import NotFound from './pages/NotFound'

function App() {

  return (
    <>
      <Provider store={Productstore}>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/products' element={<ProductList />} />
            <Route path='/products/:productId' element={<ProductDetails />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/success' element={<Success />} />
            <Route path='/*' element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  )
}

export default App