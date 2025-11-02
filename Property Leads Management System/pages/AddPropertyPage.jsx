
import React, { useState } from 'react';
import { LuUpload } from "react-icons/lu";

const AddPropertyPage = ({ onAddProperty, onCancel }) => {
  const [formData, setFormData] = useState({
    propertyName: '',
    propertyType: '',
    address: '',
    price: '',
    city: ''
  });

  const propertyTypes = [
    'Villa', 'Apartment', 'Beach House', 'Cabin', 'Loft', 
    'Family Home', 'Penthouse', 'Cottage', 'Condominium', 
    'Estate', 'Townhouse', 'Duplex', 'Retreat', 'Studio', 
    'Farmhouse', 'Townhome'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.propertyName || !formData.propertyType || !formData.address || !formData.price) {
      alert('Please fill in all required fields');
      return;
    }

    const newProperty = {
      id: Date.now(),
      name: formData.propertyName,
      type: formData.propertyType,
      address: formData.address,
      price: parseInt(formData.price),
      city: formData.city,
      size: "0 sq ft",
      status: "Available",
      year: 2023,
      beds: 0,
      baths: 0
    };

    onAddProperty(newProperty);
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full border-2 border-gray-300 mb-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-black rounded-full">
              <LuUpload className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Upload Property images
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Property Name
              </label>
              <input
                type="text"
                name="propertyName"
                value={formData.propertyName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="Enter property name"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Property Type
              </label>
              <select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              >
                <option value="">Select property type</option>
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="Enter full address"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Price
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  placeholder="Enter price"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                City
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="Enter city"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-6">
          
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPropertyPage;



