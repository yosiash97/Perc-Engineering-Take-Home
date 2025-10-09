# Building Management API Documentation

## Overview
This API provides endpoints for managing buildings and their associated custom fields for different clients.

## Base URL
```
http://localhost:3000/api/v1
```

## Endpoints

### GET /clients
Returns all clients with their custom field configurations.

**Response:**
```json
{
  "status": "success",
  "clients": [
    {
      "id": 1,
      "name": "Rock Walls Only",
      "custom_fields": [
        {
          "id": 1,
          "name": "rock_wall_size",
          "field_type": "number",
          "description": "Size of rock wall in feet",
          "enum_options": null
        }
      ]
    }
  ]
}
```

### GET /clients/:id
Returns a specific client with their custom field configurations.

### GET /buildings
Returns all buildings with pagination support.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `per_page` (optional): Items per page (default: 10)

**Response:**
```json
{
  "status": "success",
  "buildings": [
    {
      "id": "1",
      "client_name": "Rock Walls Only",
      "address": "45 Main St, Boulder, CO, 80302",
      "rock_wall_size": "15",
      "rock_wall_length": "26",
      "rock_type": "Granite"
    }
  ],
  "pagination": {
    "current_page": 1,
    "total_pages": 1,
    "total_count": 5
  }
}
```

### GET /buildings/:id
Returns a specific building with all its details.

### POST /clients/:client_id/buildings
Creates a new building for the specified client.

**Request Body:**
```json
{
  "building": {
    "address": "123 Main St",
    "city": "Denver",
    "state": "CO",
    "zip_code": "80201"
  },
  "custom_fields": {
    "rock_wall_size": "20",
    "rock_wall_length": "30",
    "rock_type": "Limestone"
  }
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Building created successfully",
  "building_id": 123
}
```

### PATCH /buildings/:id
Updates an existing building.

**Request Body:** Same format as create

**Response:**
```json
{
  "status": "success",
  "message": "Building updated successfully"
}
```

## Error Handling

All endpoints return errors in the following format:
```json
{
  "status": "error",
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

## Custom Field Validation

- **Number fields**: Must be valid decimal numbers
- **Enum fields**: Must be one of the predefined options
- **Freeform fields**: Any text value is accepted

## Authentication

Currently, all endpoints are open and do not require authentication.