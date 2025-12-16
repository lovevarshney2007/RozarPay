import React from 'react'
import Product from './components/Product';
import PaymentSuccess from './components/PaymentSuccess';
import productsData from './components/data';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Product products={productsData}/>}></Route>
        <Route path='/paymentSuccess' element={<PaymentSuccess/>}></Route>
      </Routes>
    </Router>
    
  )
}

export default App