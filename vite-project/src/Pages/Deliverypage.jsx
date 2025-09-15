import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

function Deliverypage() {
  
  const [activeTab, setActiveTab] = useState('home');
  const [searchParams, setSearchParams] = useSearchParams();
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    address1: '',
    address2: '',
    pincode: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const tabType = searchParams.get('type');
    if (tabType === 'home' || tabType === 'work') {
      setActiveTab(tabType);
    }
  }, [searchParams]);

  useEffect(() => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      address1: '',
      address2: '',
      pincode: ''
    });
    setError(null);
    setErrors({});

    const nameInput = document.getElementById('name');
    if (nameInput) nameInput.focus();
  }, [activeTab]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'name') {
      const onlyLetters = value.replace(/[^a-zA-Z\s_&$~`-]/g, '');
      setFormData({ ...formData, [name]: onlyLetters });
    } else if (name === 'phone' || name === 'pincode') {
      const digitsOnly = value.replace(/\D/g, '');
      setFormData({ ...formData, [name]: digitsOnly });
    } else if (name === 'email') {
      const validEmailChars = value.replace(/[^a-zA-Z0-9@._-]/g, '');
      setFormData({ ...formData, [name]: validEmailChars });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.address.trim()) newErrors.address = 'Address Line 1 is required';
    if (!formData.address1.trim()) newErrors.address1 = 'Address Line 2 is required';
    if (!formData.address2.trim()) newErrors.address2 = 'Address Line 3 is required';

    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const otherTab = activeTab === 'home' ? 'work' : 'home';
    const otherAddresses = JSON.parse(localStorage.getItem(`${otherTab}AddressList`) || '[]');
    const isSame = otherAddresses.some(addr =>
      addr.address === formData.address &&
      addr.address1 === formData.address1 &&
      addr.address2 === formData.address2
    );

    if (isSame) {
      setError(`${activeTab.toUpperCase()} address cannot be the same as a ${otherTab.toUpperCase()} address.`);
      return;
    }

    if (!navigator.onLine) {
      const localBackup = JSON.parse(localStorage.getItem(`${activeTab}AddressList`) || '[]');
      localBackup.push(formData);
      localStorage.setItem(`${activeTab}AddressList`, JSON.stringify(localBackup));
      navigate('/purchase');
      return;
    }

    setLoading(true);
    fetch('http://localhost:5000/api/addresses/add', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...formData,
        type: activeTab,
        isPrimary: false
      })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message || "Address saved successfully!");
        console.log("📦 All addresses:", data);
        navigate('/purchase');
      })
      .catch(error => {
        console.error("Failed to save address:", error);
        setError("Server Error. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  const handleAddNew = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      address1: '',
      address2: '',
      pincode: ''
    });
    setError(null);
    setErrors({});
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="max-w-xl mx-auto bg-white shadow rounded-md p-4">
        <div className="flex justify-center mb-4">
          <button
            className={`px-4 py-2 rounded-t-md font-semibold ${activeTab === 'home' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => {
              setActiveTab('home');
              setSearchParams({ type: 'home' });
            }}
          >
            Home
          </button>
          <button
            className={`px-4 py-2 rounded-t-md font-semibold ml-2 ${activeTab === 'work' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => {
              setActiveTab('work');
              setSearchParams({ type: 'work' });
            }}
          >
            Work
          </button>
        </div>

        <div className="flex justify-center mb-6">
          <button
            onClick={handleAddNew}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 font-semibold"
          >
            + Add New Address
          </button>
        </div>

        <h2 className="text-xl font-bold text-center mb-4">
          {activeTab === 'home' ? 'Home' : 'Work'} Delivery Address
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 border border-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold">Name</label>
            <input id="name" name="name" value={formData.name} onChange={handleChange} className="border w-full p-2 rounded" autoComplete="name" />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label className="block font-semibold">Phone</label>
            <input id="phone" name="phone" value={formData.phone} onChange={handleChange} className="border w-full p-2 rounded" autoComplete="tel" />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
          </div>

          <div>
            <label className="block font-semibold">Email</label>
            <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} className="border w-full p-2 rounded" autoComplete="email" />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div>
            <label className="block font-semibold">Address Line 1</label>
            <input id="address" name="address" value={formData.address} onChange={handleChange} className="border w-full p-2 rounded" />
            {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
          </div>

          <div>
            <label className="block font-semibold">Address Line 2</label>
            <input id="address1" name="address1" value={formData.address1} onChange={handleChange} className="border w-full p-2 rounded" />
            {errors.address1 && <p className="text-red-500 text-sm">{errors.address1}</p>}
          </div>

          <div>
            <label className="block font-semibold">Address Line 3</label>
            <input id="address2" name="address2" value={formData.address2} onChange={handleChange} className="border w-full p-2 rounded" />
            {errors.address2 && <p className="text-red-500 text-sm">{errors.address2}</p>}
          </div>

          <div>
            <label className="block font-semibold">Pincode</label>
            <input id="pincode" name="pincode" value={formData.pincode} onChange={handleChange} className="border w-full p-2 rounded" />
            {errors.pincode && <p className="text-red-500 text-sm">{errors.pincode}</p>}
          </div>

          <div className="flex justify-between gap-4 mt-6">
            <button
              type="submit"
              disabled={loading}
              className={`bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Saving...' : 'Save Address'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/purchase')}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 w-full"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Deliverypage;
