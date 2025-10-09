import React, { useState, useEffect } from 'react';
import BuildingList from './BuildingList';
import BuildingForm from './BuildingForm';

const BuildingApp = () => {
  const [buildings, setBuildings] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState(null);

  const fetchBuildings = async () => {
    try {
      const response = await fetch('/api/v1/buildings');
      const data = await response.json();
      if (data.status === 'success') {
        setBuildings(data.buildings);
      } else {
        setError('Failed to fetch buildings');
      }
    } catch (err) {
      setError('Error fetching buildings: ' + err.message);
    }
  };

  const fetchClients = async () => {
    try {
      const response = await fetch('/api/v1/clients');
      const data = await response.json();
      if (data.status === 'success') {
        setClients(data.clients);
      } else {
        setError('Failed to fetch clients');
      }
    } catch (err) {
      setError('Error fetching clients: ' + err.message);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchBuildings(), fetchClients()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreateBuilding = () => {
    setEditingBuilding(null);
    setShowForm(true);
  };

  const handleEditBuilding = (building) => {
    setEditingBuilding(building);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingBuilding(null);
    fetchBuildings();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBuilding(null);
  };

  if (loading) {
    return <div style={{ padding: '20px' }}>Loading...</div>;
  }

  if (error) {
    return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #e9ecef',
        padding: '20px 0',
        marginBottom: '30px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ 
            margin: 0, 
            color: '#343a40',
            fontSize: '28px',
            fontWeight: '600'
          }}>
            🏢 Building Management System
          </h1>
          
          {!showForm && (
            <button 
              onClick={handleCreateBuilding}
              style={{
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '500',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 4px rgba(40, 167, 69, 0.2)'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#218838'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#28a745'}
            >
              + Add New Building
            </button>
          )}
        </div>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 20px'
      }}>
        {!showForm ? (
          <BuildingList 
            buildings={buildings} 
            onEdit={handleEditBuilding}
          />
        ) : (
          <BuildingForm
            building={editingBuilding}
            clients={clients}
            onSuccess={handleFormSuccess}
            onCancel={handleFormCancel}
          />
        )}
      </div>
    </div>
  );
};

export default BuildingApp;