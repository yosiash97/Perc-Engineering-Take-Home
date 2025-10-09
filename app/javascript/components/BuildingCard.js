import React from 'react';

const BuildingCard = ({ building, onEdit }) => {
  const customFields = { ...building };
  delete customFields.id;
  delete customFields.client_name;
  delete customFields.address;

  const getClientEmoji = (clientName) => {
    if (clientName.includes('Rock')) return '🪨';
    if (clientName.includes('Brick')) return '🧱';
    if (clientName.includes('Modern')) return '🏢';
    if (clientName.includes('Historic')) return '🏛️';
    if (clientName.includes('Green')) return '🌱';
    return '🏠';
  };

  return (
    <div style={{
      border: '1px solid #e9ecef',
      borderRadius: '12px',
      padding: '24px',
      backgroundColor: 'white',
      boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
      transition: 'all 0.2s ease',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.08)';
      e.currentTarget.style.transform = 'translateY(0)';
    }}>
      
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, #28a745, #20c997)'
      }}></div>

      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span style={{ fontSize: '20px' }}>{getClientEmoji(building.client_name)}</span>
          <h3 style={{ margin: 0, color: '#343a40', fontSize: '18px', fontWeight: '600' }}>
            {building.address}
          </h3>
        </div>
        <div style={{ 
          display: 'inline-block',
          backgroundColor: '#f8f9fa',
          color: '#495057',
          padding: '4px 10px',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: '500'
        }}>
          {building.client_name}
        </div>
      </div>

      {Object.keys(customFields).length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ 
            margin: '0 0 12px 0', 
            fontSize: '14px', 
            color: '#6c757d',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Custom Properties
          </h4>
          <div style={{ 
            display: 'grid',
            gap: '8px'
          }}>
            {Object.entries(customFields).map(([key, value]) => (
              <div key={key} style={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 12px',
                backgroundColor: '#f8f9fa',
                borderRadius: '6px',
                fontSize: '14px'
              }}>
                <span style={{ 
                  color: '#495057',
                  fontWeight: '500',
                  textTransform: 'capitalize'
                }}>
                  {key.replace(/_/g, ' ')}
                </span>
                <span style={{ 
                  color: value ? '#343a40' : '#adb5bd',
                  fontStyle: value ? 'normal' : 'italic',
                  textAlign: 'right',
                  maxWidth: '60%',
                  wordBreak: 'break-word'
                }}>
                  {value || 'Not set'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => onEdit(building)}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '500',
          width: '100%',
          transition: 'all 0.2s ease'
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
      >
        ✏️ Edit Building
      </button>
    </div>
  );
};

export default BuildingCard;