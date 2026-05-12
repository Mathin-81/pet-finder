import React, { useState, useEffect } from 'react';
import { getAllAdoptionRequests, updateAdoptionStatus } from '../services/api';
import './Requests.css';

function AdminRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const res = await getAllAdoptionRequests();
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateAdoptionStatus(id, status);
      loadRequests();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="requests-container">
      <h1>Manage Adoption Requests</h1>
      {requests.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>No adoption requests found.</p>
        </div>
      ) : (
        <div>
          {requests.map(req => (
            <div key={req._id} className="request-card">
              <h3>{req.pet?.name || 'Unknown Pet'}</h3>
              <p className="request-detail"><strong>Requested by:</strong> {req.user?.name} ({req.user?.email})</p>
              <p className="request-detail"><strong>Phone:</strong> {req.user?.phone}</p>
              <p className="request-detail"><strong>Message:</strong> {req.message}</p>
              <p className="request-detail"><strong>Date:</strong> {new Date(req.createdAt).toLocaleDateString()}</p>
              <div>
                <span className={`request-status ${req.status}`}>
                  {req.status}
                </span>
              </div>
              {req.status === 'pending' && (
                <div className="request-actions">
                  <button className="btn-approve" onClick={() => handleStatusUpdate(req._id, 'approved')}>Approve</button>
                  <button className="btn-reject" onClick={() => handleStatusUpdate(req._id, 'rejected')}>Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminRequests;
