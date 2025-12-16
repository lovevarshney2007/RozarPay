import React from 'react';
import axios from 'axios'
import '../styles/Products.css';

function Product({products}) {
   
  const checkOuthandler = async(amount) => {
    const {data:keyData} = await axios.get("/api/v1/getKey");
    const {key} = keyData
 
  
    const {data:orderdata} = await axios.post("/api/v1/payment/process",{
        amount
    })
    const {order} = orderdata;
    console.log(order);
    const options = {
        key, // Replace with your Razorpay key_id
        amount,
        currency: 'INR',
        name: 'Love Bajar',
        description: 'RozarPay Integration Learning',
        order_id: order.id,
        callback_url: '/api/v1/paymentVerification', // Your success URL
        prefill: {
          name: 'Love',
          email: 'lovevarshney7002@gmail.com',
          contact: '9999999999'
        },
        theme: {
          color: '#F37254'
        },
      };

      const rzp = new Razorpay(options);
      rzp.open();
  }

  return (
    <div className="products-container">
        { products.map((item)=> (
            <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} className='product-image' />
            <h3 className='product-title'>{item.title} </h3>
            <p className='product-price'>{item.price} <strong></strong></p>
            <button className='pay-button' onClick={() => checkOuthandler(item.price)} >Pay({item.price} )/-</button>
        </div>
        )) }
    </div>
    
  )
}

export default Product