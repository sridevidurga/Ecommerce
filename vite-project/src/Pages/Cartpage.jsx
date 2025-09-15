import React from 'react';
import { useCart } from '../Context/CartContext1.jsx';
import Purchasepage from './Purchasepage.jsx';
import { useNavigate } from 'react-router-dom';

function Cartpage() {
  const { cartItems, incrementQty, decrementQty } = useCart();
const navigate = useNavigate();
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800"> Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center"
            >
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-32 h-32 object-contain mb-4"
              />
              <h2 className="text-xl font-semibold mb-2 text-center">{item.title}</h2>
              <p className="text-gray-700 mb-1"><b>Price:</b> ${item.price}</p>

              <div className="flex items-center mt-2 space-x-2">
                <button
                  onClick={() => decrementQty(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  −
                </button>
                <span className="text-lg font-medium">{item.qty}</span>
                <button onClick={() => incrementQty(item.id)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  +
                </button>
              </div>
            </div>


          ))}
        </div>
      
      )}

      <div >
    <button onClick={ () => navigate('/purchase')}
      className="fixed bottom-6 right-6 bg-blue-600 text-white text-lg px-6 py-3 rounded hover:bg-blue-700 shadow-lg z-50 cursor-pointer"
>
      Purchase
    </button>
    
  </div>





    </div> 
    
  );
}

export default Cartpage;
