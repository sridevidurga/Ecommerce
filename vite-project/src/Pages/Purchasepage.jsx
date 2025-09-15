import React, { useState, useEffect } from 'react';
import { useCart } from '../Context/CartContext1.jsx';
import { useNavigate } from 'react-router-dom';

function Purchasepage() {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const [homeAddresses, setHomeAddresses] = useState([]);
  const [workAddresses, setWorkAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingPrimaryId, setUpdatingPrimaryId] = useState(null);

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);


  const fetchAddresses = async () => {
  try {
    const res = await fetch('http://localhost:5000/api/addresses');
    const data = await res.json();

    const home = data.filter((item) => item.type === 'home');
    const work = data.filter((item) => item.type === 'work');

    setHomeAddresses(home);
    setWorkAddresses(work);
  } catch (err) {
    console.error('Error fetching address:');
  } finally {
    setLoading(false);
  }
};
  // 👉 Fetch from MongoDB
  useEffect(() => {
    // setLoading(true);
    // setUpdatingPrimaryId(null);
    fetchAddresses();
  }, []);

  //  Delete Address from MongoDB
  const handleDeleteAddress = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/addresses/${id}`, {
        method: 'DELETE',
      });

      setHomeAddresses((prev) => prev.filter((a) => a._id !== id));
      setWorkAddresses((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  // ⭐ Set as Primary in MongoDB
  const handleAddToPrimary = async (id) => {
    if (updatingPrimaryId === id) return;
    setUpdatingPrimaryId(id);
    try {
      const res = await fetch(`http://localhost:5000/api/addresses/setPrimary/${id}`, {
        method: 'PATCH',
      });
    console.log('Setting primary address:', res);
    
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error('Failed to update primary address');
      }
      console.log('Primary address updated successfully');
      

       fetchAddresses(); 
    } catch (err) {
      console.error('Set primary failed:', err);
    } finally {
      setUpdatingPrimaryId(null);
    }
  };

 

  const renderAllAddresses = () => {
    const all = [
      ...homeAddresses.map((item) => ({ ...item, type: 'home' })),
      ...workAddresses.map((item) => ({ ...item, type: 'work' })),
    ];

    const primaryIndex = all.findIndex((a) => a.primary);
    if (primaryIndex !== -1) {
      const [primary] = all.splice(primaryIndex, 1);
      all.unshift(primary);
    }

    if (all.length === 0) {
      return (
        <div className="bg-white p-4 rounded shadow w-full">
          <h3 className="text-lg font-semibold mb-2">No Address Found</h3>
          <button
            onClick={() => navigate('/delivery')}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Add Address
          </button>
        </div>
      );
    }

    return all.map((item) => (
      <div key={item._id} className={`bg-white p-4 rounded shadow w-full relative mb-6 ${item.primary ? 'border-2 border-green-500' : ''}`}>
        <h3 className="text-lg font-semibold mb-2">{item.type === 'home' ? 'Home' : 'Work'} Address</h3>

        <p><strong>Name:</strong> {item.name}</p>
        <p><strong>Phone:</strong> {item.phone}</p>
        <p><strong>Email:</strong> {item.email}</p>
        <p><strong>Address:</strong> {item.address}</p>
        <p><strong>Address Line 1:</strong> {item.address1}</p>
        <p><strong>Address Line 2:</strong> {item.address2}</p>
        <p><strong>Address Line 3:</strong> {item.address3}</p>
        <p><strong>Pincode:</strong> {item.pincode}</p>

        <div className="flex gap-2 mt-4">
          <button
            className="bg-blue-500 text-white font-semibold px-6 py-2 rounded hover:bg-blue-700"
            onClick={() => navigate(`/delivery?type=${item.type}`)}
          >
            Change Address
          </button>
          <button
            className="bg-red-500 text-white font-semibold px-6 py-2 rounded hover:bg-red-700"
            onClick={() => handleDeleteAddress(item._id)}
          >
            Delete Address
          </button>
        </div>

        <div className="absolute top-2 right-3">
  {item.isPrimary ? (
    <span className="text-green-600 font-semibold text-sm">✓ Primary Address</span>
  ) : (
    <button
      disabled={updatingPrimaryId === item._id}
      className={`text-sm font-semibold px-3 py-1 rounded ${
        updatingPrimaryId === item._id
          ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
          : 'bg-gray-300 text-gray-800 hover:bg-gray-400'
      }`}
      onClick={() => handleAddToPrimary(item._id)}
    >
      {updatingPrimaryId === item._id ? 'Updating...' : '+ Add to Primary'}
    </button>
  )}
</div>
      </div>
    ));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="relative flex items-center mb-10 w-full">
        <button
          className="absolute left-0 bg-green-400 text-white font-bold px-3 py-3 cursor-pointer"
          onClick={() => navigate('/delivery')}
        >
          + Add New Address
        </button>
        <h1 className="mx-auto text-3xl font-bold text-gray-800">Purchase Here</h1>
      </div>

      {loading ? (
        <p className="text-center text-gray-600">Loading addresses...</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* LEFT - Address */}
          <div className="w-full lg:w-1/2 space-y-6">{renderAllAddresses()}</div>

          {/* RIGHT - Cart Items */}
          <div className="w-full lg:w-1/2">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-600">Your cart is empty.</p>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded shadow flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-20 h-20 object-contain rounded"
                      />
                      <div>
                        <h2 className="text-xl font-semibold">{item.title}</h2>
                        <p className="text-gray-700">
                          Price: ${item.price} × {item.qty} = ${item.price * item.qty}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div className="mt-8 flex items-center justify-between">
                  <button
                    onClick={() => navigate('/cart')}
                    className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
                  >
                    Back to Cartpage
                  </button>

                  <div className="text-2xl font-bold text-gray-800">
                    Total: ${totalAmount.toFixed(2)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Purchasepage;
