# Interior Design Manager

This project is a web application designed to manage interior design tasks efficiently. It consists of a frontend built with React and a backend powered by Node.js and Express. The application allows users to create, update, and manage tasks related to interior design projects.

## Project Structure

The project is organized into the following main directories:

- **frontend**: Contains the client-side application built with React.
  - **public**: Static files, including the main HTML file.
  - **src**: Source code for the React application, including components, pages, hooks, and services.
  - **package.json**: Configuration file for npm dependencies and scripts.
  - **tsconfig.json**: TypeScript configuration file for the frontend.

- **backend**: Contains the server-side application built with Node.js and Express.
  - **src**: Source code for the backend application, including controllers, routes, models, and services.
  - **package.json**: Configuration file for npm dependencies and scripts.
  - **tsconfig.json**: TypeScript configuration file for the backend.

- **infra**: Contains infrastructure-related files, including Docker configurations.
  - **docker-compose.yml**: Defines services for running the application using Docker.
  - **.env.example**: Example environment variables needed for the application.

- **scripts**: Contains utility scripts, such as database setup scripts.

- **.gitignore**: Specifies files and directories to be ignored by Git.

- **package.json**: Root-level configuration file for npm dependencies and scripts.

- **tsconfig.json**: Root-level TypeScript configuration file.

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd interior-design-manager
   ```

2. **Install dependencies**:
   - For the frontend:
     ```
     cd frontend
     npm install
     ```
   - For the backend:
     ```
     cd backend
     npm install
     ```

3. **Set up environment variables**:
   Copy the `.env.example` file in the `infra` directory to `.env` and fill in the necessary values.

4. **Run the application**:
   - Start the backend server:
     ```
     cd backend
     npm start
     ```
   - Start the frontend application:
     ```
     cd frontend
     npm start
     ```

5. **Access the application**:
   Open your browser and navigate to `http://localhost:3000` to view the frontend application.

## Features

- Create, update, and delete tasks.
- View tasks in a dashboard.
- Manage projects and their associated tasks.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.