#!/bin/bash

# This script sets up the database for the interior design manager application.

# Load environment variables from the .env file
if [ -f ../infra/.env ]; then
    export $(cat ../infra/.env | xargs)
fi

# Database setup commands
DB_NAME="interior_design_manager"
DB_USER="${DB_USER:-root}"
DB_PASSWORD="${DB_PASSWORD:-password}"

# Create the database
echo "Creating database: $DB_NAME"
mysql -u $DB_USER -p$DB_PASSWORD -e "CREATE DATABASE IF NOT EXISTS $DB_NAME;"

# Run migrations or seed the database if necessary
# Uncomment the following line if you have a migration tool set up
# npx sequelize-cli db:migrate

echo "Database setup complete."