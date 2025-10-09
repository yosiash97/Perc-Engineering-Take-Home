#!/bin/bash

echo "Setting up the Perchwell Building Management Application..."

echo "Building Docker containers..."
docker compose build

echo "Starting database..."
docker compose up -d db

echo "Waiting for database to be ready..."
sleep 10

echo "Running database migrations..."
docker compose exec web rails db:create
docker compose exec web rails db:migrate

echo "Seeding database with sample data..."
docker compose exec web rails db:seed

echo "Starting the application..."
docker compose up

echo "Setup complete! The application should be available at http://localhost:3000"