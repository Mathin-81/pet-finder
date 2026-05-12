import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPetById, updatePet } from '../services/api';
import './Auth.css';

function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', type: '', breed: '', age: '', description: '', location: '', image: '', status: 'available' });

  useEffect(() => {
    getPetById(id).then(res => setFormData(res.data)).catch(err => console.error(err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePet(id, formData);
      navigate(`/pets/${id}`);
    } catch (error) {
      alert('Failed to update pet');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Edit Pet</h2>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Pet Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          <input name="type" placeholder="Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} required />
          <input name="breed" placeholder="Breed" value={formData.breed} onChange={(e) => setFormData({ ...formData, breed: e.target.value })} />
          <input name="age" type="number" placeholder="Age" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
          <input name="location" placeholder="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
          <input name="image" placeholder="Image URL" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
          <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
            <option value="available">Available</option>
            <option value="adopted">Adopted</option>
          </select>
          <textarea name="description" placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows="4" />
          <button type="submit">Update Pet</button>
        </form>
      </div>
    </div>
  );
}

export default EditPet;
