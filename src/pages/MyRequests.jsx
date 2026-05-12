import React, { useState, useEffect } from 'react';
import { getUserAdoptionRequests } from '../services/api';
import './Requests.css';

function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const res = await getUserAdoptionRequests();
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="requests-container">
      <h1>My Adoption Requests</h1>
      {requests.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>No requests yet</p>
        </div>
      ) : (
        <div>
          {requests.map(req => (
            <div key={req._id} className="request-card">
              <h3>{req.pet?.name || 'Unknown Pet'}</h3>
              <p className="request-detail"><strong>Type:</strong> {req.pet?.type}</p>
              <p className="request-detail"><strong>Message:</strong> {req.message}</p>
              <p className="request-detail"><strong>Submitted:</strong> {new Date(req.createdAt).toLocaleDateString()}</p>
              <div>
                <span className={`request-status ${req.status}`}>
                  {req.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRequests;
