import React, { useState } from 'react';

const SharedInput = ({ 
  type = 'text', 
  label, 
  placeholder, 
  value, 
  onChange, 
  error,
  required = false 
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {type === 'textarea' ? (
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
          rows="4"
        />
      ) : type === 'checkbox' ? (
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={value}
            onChange={onChange}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">{placeholder}</span>
        </div>
      ) : type === 'radio' ? (
        <div className="flex items-center">
          <input
            type="radio"
            checked={value}
            onChange={onChange}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">{placeholder}</span>
        </div>
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
        />
      )}
      
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default function SharedInputDemo() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    message: '',
    newsletter: false,
    gender: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    alert('Form submitted successfully!\n' + JSON.stringify(formData, null, 2));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Shared Input Component Demo
        </h1>
        
        <div>
          <SharedInput
            type="text"
            label="Full Name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange('name')}
            error={errors.name}
            required
          />
          
          <SharedInput
            type="email"
            label="Email Address"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange('email')}
            error={errors.email}
            required
          />
          
          <SharedInput
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange('password')}
            error={errors.password}
            required
          />
          
          <SharedInput
            type="textarea"
            label="Message"
            placeholder="Enter your message"
            value={formData.message}
            onChange={handleChange('message')}
          />
          
          <SharedInput
            type="checkbox"
            placeholder="Subscribe to newsletter"
            value={formData.newsletter}
            onChange={handleChange('newsletter')}
          />
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
            <div className="space-y-2">
              <SharedInput
                type="radio"
                placeholder="Male"
                value={formData.gender === 'male'}
                onChange={() => setFormData(prev => ({ ...prev, gender: 'male' }))}
              />
              <SharedInput
                type="radio"
                placeholder="Female"
                value={formData.gender === 'female'}
                onChange={() => setFormData(prev => ({ ...prev, gender: 'female' }))}
              />
            </div>
          </div>
          
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all"
          >
            Submit Form
          </button>
        </div>
      </div>
    </div>
  );
}