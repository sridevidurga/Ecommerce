import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext1.jsx';

function Productpage() {
     const { addToCart } = useCart(); 
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className='text-center mt-10 text-xl'>Loading...</div>;

  return (
    <div className='bg-white mt-10 p-6 rounded-xl shadow-xl max-w-4xl mx-auto'>
      <h2 className='text-2xl font-bold mb-4 text-center'>{product.title}</h2>
      <img src={product.images[0]} alt={product.title} className='w-64 h-64 object-contain mx-auto mb-4'
      />
      <p ><b>Description:</b> {product.description}</p>
      <p ><b>Brand:</b> {product.brand}</p>
      <p ><b>Category:</b> {product.category}</p>
      <p ><b>Price:</b> ${product.price}</p>
      <p ><b>Rating:</b> {product.rating}</p>
     <div className="flex justify-between mt-4">
  <button
    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 cursor-pointer"
    onClick={() => navigate('/')}
  >
    Close
  </button>

  <button onClick={() => {
    addToCart(product);
    navigate('/cart');   }}
    className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 cursor-pointer"
  >
    + Add to Cart
  </button>
</div>

    </div>
  );
}

export default Productpage;
