import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';



function Homepage() {
    const [products, setproducts] = useState([]);
    const [search, setSearch] = useState('');
    const [Error, setError] = useState(null);
    const navigate = useNavigate();

    // const Products = fetch('https://dummyjson.com/products')
    //     // .then(res => res.json())
    //     const data = Products.then(res => res.json())
    //     .then(data => setproducts(data.products))
    // console.log(Products);

    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then(res => {
                if (!res.ok) {
                    throw new Error('No response from server');
                }
                return res.json();
            })
            .then(data => setproducts(data.products))
            .catch(err => setError(err.message));
    }, [])

    console.log(products);

    const filteredProducts = products.filter((Product) => {
        const p = search.toLowerCase();
        return (Product.title.toLowerCase().includes(p) ||
            Product.description.toLowerCase().includes(p) ||
            Product.category.toLowerCase().includes(p));
    }
    )
    return (

       

            <div className="flex flex-col items-center justify-center mb-8">
                 
                <h1 className='text-3xl font-bold text-white  mb-4'>product list</h1>
               <br></br>
                
                
                <div className='flex gap-2'>
                    
                    <input
                        type="text"
                         value={search}
                        placeholder='Search' 
                        onChange={(e) => setSearch(e.target.value)}
                        className='border-2 border-gray-300 rounded p-2 w-64'
                    />
                    <button className='bg-amber-100 px-4 py-2 rounded hover:bg-amber-200'>
                        Go
                    </button>
                </div><br></br>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ' >

                    {
                        filteredProducts.map((product) => (

                            <div className='bg-white text-black rounded-xl shadow-lg p-4 transform transition h-auto w-80 items-center cursor-pointer'
                                key={product.id} onClick={() => navigate(`/product/${product.id}`)}>
                                <h2 className='text-xl font-bold mb-2 justify-center'>{product.title}</h2>
                                <img src={product?.images[0]} alt={product.title} className='w-48 h-48 object-contain mb-4 rounded mx-auto' />
                                <p > <b>Description:</b><br></br>{product.description}</p>
                                <p> <b>Category:</b>{product.category}</p>
                                <p><b>Price: $</b>{product.price}</p>
                                <p> <b>Availability Status:</b>{product.availabilityStatus}</p>
                                <p><b>Rating:</b>{product.rating}</p>

                            </div>
                        ))}

                </div>
            </div>

      
    )
}

export default Homepage
