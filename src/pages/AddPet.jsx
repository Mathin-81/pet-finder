import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPet } from '../services/api';
import './Auth.css';

function AddPet() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', species: '', breed: '', age: '', description: '',
    status: 'lost', location: '', contactInfo: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPet(formData);
      navigate('/pets');
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Report/Add Pet</h2>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Pet Name" onChange={handleChange} required />
          <input name="species" placeholder="Species (e.g. Dog, Cat)" onChange={handleChange} required />
          <input name="breed" placeholder="Breed" onChange={handleChange} />
          <input name="age" type="number" placeholder="Age" onChange={handleChange} />
          <select name="status" onChange={handleChange}>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
            <option value="available">Available for Adoption</option>
          </select>
          <input name="location" placeholder="Location" onChange={handleChange} required />
          <textarea name="description" placeholder="Description" onChange={handleChange} rows="4" />
          <input name="contactInfo" placeholder="Contact Info" onChange={handleChange} required />
          <button type="submit">Submit Pet</button>
        </form>
      </div>
    </div>
  );
}

export default AddPet;
