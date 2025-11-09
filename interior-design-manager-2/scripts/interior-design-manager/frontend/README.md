# Interior Design Manager Frontend

This project is a frontend application for managing interior design tasks. It is built using React and TypeScript, providing a user-friendly interface for task management.

## Project Structure

- **public/**: Contains static files.
  - **index.html**: The main HTML file for the application.

- **src/**: Contains the source code for the application.
  - **main.tsx**: The entry point for the React application.
  - **App.tsx**: The root component of the application.
  - **components/**: Contains reusable components.
    - **TaskCard.tsx**: Displays information about a specific task.
    - **TaskForm.tsx**: Provides a form for creating or editing tasks.
  - **pages/**: Contains page components.
    - **Dashboard.tsx**: Displays an overview of tasks and projects.
    - **ProjectView.tsx**: Shows details of a specific project and its associated tasks.
  - **hooks/**: Contains custom hooks.
    - **useTasks.ts**: Manages the state and logic related to tasks.
  - **services/**: Contains API service functions.
    - **api.ts**: Functions for making API calls to the backend for task management.
  - **types/**: Contains TypeScript types and interfaces.
    - **index.ts**: Type definitions used throughout the application.

## Installation

To get started with the frontend application, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   cd interior-design-manager/frontend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

## Usage

Once the development server is running, you can access the application at `http://localhost:3000`. You will be able to create, view, and manage your interior design tasks through the user interface.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.