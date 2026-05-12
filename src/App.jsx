import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import PetList from './pages/PetList.jsx';
import PetDetail from './pages/PetDetail.jsx';
import AddPet from './pages/AddPet.jsx';
import EditPet from './pages/EditPet.jsx';
import MyRequests from './pages/MyRequests.jsx';
import AdminRequests from './pages/AdminRequests.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pets" element={<PetList />} />
            <Route path="/pets/:id" element={<PetDetail />} />
            <Route path="/add-pet" element={<PrivateRoute><AddPet /></PrivateRoute>} />
            <Route path="/edit-pet/:id" element={<PrivateRoute><EditPet /></PrivateRoute>} />
            <Route path="/my-requests" element={<PrivateRoute><MyRequests /></PrivateRoute>} />
            <Route path="/admin/requests" element={<PrivateRoute adminOnly><AdminRequests /></PrivateRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
