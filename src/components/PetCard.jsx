import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import './PetCard.css';

function PetCard({ pet }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({});
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;  
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const tiltX = ((y - centerY) / centerY) * -10; 
    const tiltY = ((x - centerX) / centerX) * 10;
    
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'none'
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)'
    });
  };

  const toggleFavorite = (e) => {
    e.preventDefault();
    setIsFavorited(!isFavorited);
  };

  return (
    <div 
      className="pet-card" 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
    >
      <div className="pet-image">
        {pet.image ? (
          <img src={pet.image} alt={pet.name} />
        ) : (
          <div className="no-image">🐾</div>
        )}
        <span className={`status-badge ${pet.status}`}>{pet.status}</span>
        <button 
          className={`favorite-btn ${isFavorited ? 'active' : ''}`} 
          onClick={toggleFavorite}
          aria-label="Favorite"
        >
          {isFavorited ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="pet-info">
        <h3>{pet.name}</h3>
        <p className="pet-type">{pet.type} - {pet.breed}</p>
        <p className="pet-details">Location: {pet.location}</p>
        <p className="pet-details">Age: {pet.age} years old</p>
        <Link to={`/pets/${pet._id}`} className="view-btn">View Details</Link>
      </div>
    </div>
  );
}

export default PetCard;
