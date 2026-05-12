import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPetById, createAdoptionRequest } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './PetDetail.css';

function PetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [pet, setPet] = useState(null);

  useEffect(() => {
    getPetById(id).then(res => setPet(res.data)).catch(err => console.error(err));
  }, [id]);

  const handleAdopt = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await createAdoptionRequest({ petId: id });
      alert('Adoption request submitted!');
    } catch (err) {
      alert('Failed to submit request');
    }
  };

  if (!pet) return <div className="pet-detail-container"><div style={{textAlign: 'center', padding: '4rem'}}>Loading...</div></div>;

  return (
    <div className="pet-detail-container">
      <div className="pet-detail-content">
        <div className="pet-detail-header">
          <img 
            src={pet.image || 'https://via.placeholder.com/400'} 
            alt={pet.name}
            className="pet-detail-image"
          />
          <div className="pet-detail-info">
            <h1>{pet.name}</h1>
            <span className={`pet-status-badge ${pet.status}`}>{pet.status}</span>
            
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Type</span>
                <span className="info-value">{pet.type}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Breed</span>
                <span className="info-value">{pet.breed || 'Mixed'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Age</span>
                <span className="info-value">{pet.age} {pet.age === 1 ? 'year' : 'years'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">{pet.location}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pet-description">
          <h2>About {pet.name}</h2>
          <p>{pet.description || 'No description available.'}</p>
        </div>
        
        {pet.status === 'available' && (
          <div className="pet-actions">
            <button onClick={handleAdopt}>Request Adoption</button>
            <button onClick={() => navigate('/pets')} style={{background: '#e2e8f0', color: '#2d3748'}}>Back to Pets</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PetDetail;
