import React, { useState, useEffect } from 'react';

const BuildingForm = ({ building, clients, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    client_id: '',
    address: '',
    city: '',
    state: '',
    zip_code: '',
    custom_fields: {}
  });
  const [selectedClient, setSelectedClient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (building) {
      const loadBuildingDetails = async () => {
        try {
          const response = await fetch(`/api/v1/buildings/${building.id}`);
          const data = await response.json();
          
          if (data.status === 'success') {
            const buildingData = data.building;
            const client = clients.find(c => c.id === buildingData.client_id);
            
            const customFields = {};
            if (client) {
              client.custom_fields.forEach(field => {
                customFields[field.name] = buildingData[field.name] || '';
              });
            }
            
            setFormData({
              client_id: buildingData.client_id,
              address: buildingData.address,
              city: buildingData.city || '',
              state: buildingData.state || '',
              zip_code: buildingData.zip_code || '',
              custom_fields: customFields
            });
            setSelectedClient(client);
          }
        } catch (err) {
          setError('Error loading building details: ' + err.message);
        }
      };
      
      loadBuildingDetails();
    }
  }, [building, clients]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCustomFieldChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      custom_fields: {
        ...prev.custom_fields,
        [fieldName]: value
      }
    }));
  };

  const handleClientChange = (e) => {
    const clientId = parseInt(e.target.value);
    const client = clients.find(c => c.id === clientId);
    
    setFormData(prev => ({
      ...prev,
      client_id: clientId,
      custom_fields: {}
    }));
    setSelectedClient(client);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const url = building 
        ? `/api/v1/buildings/${building.id}`
        : `/api/v1/clients/${formData.client_id}/buildings`;
      
      const method = building ? 'PATCH' : 'POST';
      
      const requestBody = {
        building: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip_code: formData.zip_code
        },
        custom_fields: formData.custom_fields
      };

      if (!building) {
        requestBody.client_id = formData.client_id;
      }

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': document.querySelector('[name="csrf-token"]')?.content || ''
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        onSuccess();
      } else {
        setError(data.errors ? data.errors.join(', ') : data.message);
      }
    } catch (err) {
      setError('Error saving building: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderCustomField = (field) => {
    const value = formData.custom_fields[field.name] || '';
    
    const baseInputStyle = {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #ced4da',
      borderRadius: '8px',
      fontSize: '14px',
      backgroundColor: 'white',
      color: '#495057'
    };
    
    switch (field.field_type) {
      case 'enum':
        return (
          <select
            value={value}
            onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
            style={baseInputStyle}
          >
            <option value="">Choose an option...</option>
            {field.enum_options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      case 'number':
        return (
          <input
            type="number"
            step="any"
            value={value}
            onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
            placeholder="Enter a number"
            style={baseInputStyle}
          />
        );
      default: // freeform
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
            placeholder="Enter text"
            style={baseInputStyle}
          />
        );
    }
  };

  return (
    <div style={{ 
      maxWidth: '700px',
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '32px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
      border: '1px solid #e9ecef'
    }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ 
          margin: '0 0 8px 0',
          color: '#343a40',
          fontSize: '24px',
          fontWeight: '600'
        }}>
          {building ? '✏️ Edit Building' : '🏗️ Create New Building'}
        </h2>
        <p style={{ 
          margin: 0,
          color: '#6c757d',
          fontSize: '16px'
        }}>
          {building ? 'Update building information and custom properties' : 'Add a new building with custom properties for your client'}
        </p>
      </div>
      
      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '16px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #f5c6cb',
          fontSize: '14px'
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {!building && (
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#343a40',
              fontSize: '14px'
            }}>
              Client *
            </label>
            <select
              name="client_id"
              value={formData.client_id}
              onChange={handleClientChange}
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #ced4da',
                borderRadius: '8px',
                fontSize: '14px',
                backgroundColor: 'white',
                color: '#495057'
              }}
            >
              <option value="">Choose a client...</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>{client.name}</option>
              ))}
            </select>
          </div>
        )}

        <div style={{ marginBottom: '24px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '8px', 
            fontWeight: '600',
            color: '#343a40',
            fontSize: '14px'
          }}>
            Address *
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            required
            placeholder="Enter building address"
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #ced4da',
              borderRadius: '8px',
              fontSize: '14px',
              backgroundColor: 'white',
              color: '#495057'
            }}
          />
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr 1fr', 
          gap: '16px', 
          marginBottom: '24px' 
        }}>
          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#343a40',
              fontSize: '14px'
            }}>
              City
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="City"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #ced4da',
                borderRadius: '8px',
                fontSize: '14px',
                backgroundColor: 'white',
                color: '#495057'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#343a40',
              fontSize: '14px'
            }}>
              State
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              placeholder="State"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #ced4da',
                borderRadius: '8px',
                fontSize: '14px',
                backgroundColor: 'white',
                color: '#495057'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#343a40',
              fontSize: '14px'
            }}>
              Zip Code
            </label>
            <input
              type="text"
              name="zip_code"
              value={formData.zip_code}
              onChange={handleInputChange}
              placeholder="12345"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #ced4da',
                borderRadius: '8px',
                fontSize: '14px',
                backgroundColor: 'white',
                color: '#495057'
              }}
            />
          </div>
        </div>

        {selectedClient && selectedClient.custom_fields.length > 0 && (
          <div style={{ 
            marginBottom: '32px',
            padding: '24px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #e9ecef'
          }}>
            <h3 style={{ 
              margin: '0 0 20px 0',
              color: '#343a40',
              fontSize: '18px',
              fontWeight: '600'
            }}>
              🎛️ Custom Properties
            </h3>
            <p style={{ 
              margin: '0 0 24px 0',
              color: '#6c757d',
              fontSize: '14px'
            }}>
              Configure properties specific to {selectedClient.name}
            </p>
            
            <div style={{ display: 'grid', gap: '20px' }}>
              {selectedClient.custom_fields.map(field => (
                <div key={field.id}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: '600',
                    color: '#343a40',
                    fontSize: '14px'
                  }}>
                    {field.name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </label>
                  {field.description && (
                    <p style={{ 
                      margin: '0 0 8px 0', 
                      fontSize: '13px', 
                      color: '#6c757d',
                      fontStyle: 'italic'
                    }}>
                      {field.description}
                    </p>
                  )}
                  {renderCustomField(field)}
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ 
          display: 'flex', 
          gap: '12px',
          paddingTop: '24px',
          borderTop: '1px solid #e9ecef'
        }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: loading ? '#6c757d' : '#28a745',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              flex: 1,
              transition: 'all 0.2s ease'
            }}
          >
            {loading ? '⏳ Saving...' : (building ? '💾 Update Building' : '🏗️ Create Building')}
          </button>
          
          <button
            type="button"
            onClick={onCancel}
            style={{
              backgroundColor: 'white',
              color: '#6c757d',
              border: '1px solid #ced4da',
              padding: '12px 24px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#f8f9fa';
              e.target.style.borderColor = '#adb5bd';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'white';
              e.target.style.borderColor = '#ced4da';
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BuildingForm;