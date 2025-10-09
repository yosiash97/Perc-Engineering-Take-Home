import React from 'react';
import BuildingCard from './BuildingCard';

const BuildingList = ({ buildings, onEdit }) => {
  if (!buildings || buildings.length === 0) {
    return (
      <div style={{ 
        padding: '60px 20px', 
        textAlign: 'center', 
        backgroundColor: 'white',
        borderRadius: '12px',
        border: '1px solid #e9ecef',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏗️</div>
        <h3 style={{ color: '#6c757d', margin: '0 0 8px 0', fontSize: '18px' }}>No buildings found</h3>
        <p style={{ color: '#adb5bd', margin: 0 }}>Create your first building to get started</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        marginBottom: '24px',
        gap: '12px'
      }}>
        <h2 style={{ 
          margin: 0, 
          color: '#343a40',
          fontSize: '24px',
          fontWeight: '600'
        }}>
          Buildings
        </h2>
        <span style={{
          backgroundColor: '#e9ecef',
          color: '#495057',
          padding: '4px 12px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          {buildings.length} total
        </span>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
        gap: '24px'
      }}>
        {buildings.map(building => (
          <BuildingCard 
            key={building.id} 
            building={building} 
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default BuildingList;