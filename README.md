# Perchwell Engineering Take-Home

A full-stack building management system built with Ruby on Rails and React.

## Overview

This application allows clients to manage their building portfolios with custom fields specific to each client's needs. It includes:

- **Backend**: Ruby on Rails API with PostgreSQL database
- **Frontend**: React components for building management
- **Custom Fields**: Flexible field system supporting numbers, freeform text, and enums
- **API**: RESTful endpoints for building CRUD operations

## Quick Start

### Option 1: Using the setup script (recommended)
```bash
./setup.sh
```

### Option 2: Manual setup
```bash
# Build and start the application
docker compose build
docker compose up -d db

# Setup the database
docker compose exec web rails db:create
docker compose exec web rails db:migrate
docker compose exec web rails db:seed

# Start the application
docker compose up
```

The application will be available at http://localhost:3000

## Architecture

### Database Schema

- **clients**: Client organizations
- **custom_fields**: Field definitions for each client (number, freeform, enum types)
- **buildings**: Building records with address information
- **building_custom_field_values**: Values for custom fields per building

### API Endpoints

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for detailed API documentation.

Key endpoints:
- `GET /api/v1/buildings` - List all buildings with pagination
- `POST /api/v1/clients/:client_id/buildings` - Create a building
- `PATCH /api/v1/buildings/:id` - Update a building
- `GET /api/v1/clients` - List clients and their custom fields

### Frontend Components

- **BuildingApp**: Main application component
- **BuildingList**: Grid display of building cards
- **BuildingCard**: Individual building display with custom fields
- **BuildingForm**: Create/edit form with dynamic custom fields

## Features

**Database Schema**
- Clients, buildings, custom fields, and field values tables
- Proper indexes and foreign key relationships
- Support for number, freeform, and enum field types

**API Endpoints**
- Create/read/update buildings
- Pagination support
- Error handling and validation
- Dynamic custom field support

**React Frontend**
- Building list with card-based layout
- Create/edit forms with dynamic custom fields
- API integration with error handling
- State management with React hooks

**Sample Data**
- 5 clients with different custom field configurations
- Sample buildings with custom field values

## Sample Data

The application comes with 5 pre-configured clients:

1. **Rock Walls Only** - Fields for rock wall dimensions and type
2. **Brick Walls Only** - Fields for brick color, count, and mortar type  
3. **Modern Properties** - Fields for smart home features and energy ratings
4. **Historic Buildings Inc** - Fields for architectural style and historic designations
5. **Green Architecture Co** - Fields for LEED certification and sustainable materials

## Running Tests

```bash
RAILS_ENV=test docker compose exec web bundle exec rspec
```

## Technology Stack

- **Backend**: Ruby on Rails 7.2, PostgreSQL
- **Frontend**: React, vanilla CSS
- **Development**: Docker, Docker Compose
- **Testing**: RSpec, Factory Bot

## Development Notes

- All API endpoints are currently open (no authentication required)
- Custom field validation occurs on both frontend and backend
- Pagination is implemented with simple offset/limit
- React components use functional components with hooks

