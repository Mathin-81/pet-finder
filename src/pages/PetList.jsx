import React, { useState, useEffect } from 'react';
import { getPets } from '../services/api';
import PetCard from '../components/PetCard.jsx';
import './PetList.css';

function PetList() {
  const [pets, setPets] = useState([]);
  const [filters, setFilters] = useState({ type: '', breed: '', age: '', location: '', status: 'available' });

  useEffect(() => {
    loadPets();
  }, [filters]);

  const loadPets = async () => {
    try {
      const res = await getPets(filters);
      setPets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pet-list-container">
      <div className="pet-list-header">
        <h1>🐾 Browse Pets</h1>
        <div className="filters-container">
          <input placeholder="Type (Dog, Cat...)" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} />
          <input placeholder="Breed" value={filters.breed} onChange={(e) => setFilters({ ...filters, breed: e.target.value })} />
          <input placeholder="Age" type="number" value={filters.age} onChange={(e) => setFilters({ ...filters, age: e.target.value })} />
          <input placeholder="Location" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
          <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="adopted">Adopted</option>
          </select>
        </div>
      </div>
      {pets.length === 0 ? (
        <div className="no-pets">No pets found. Try adjusting your filters.</div>
      ) : (
        <div className="pets-grid">
          {pets.map(pet => <PetCard key={pet._id} pet={pet} />)}
        </div>
      )}
    </div>
  );
}

export default PetList;
