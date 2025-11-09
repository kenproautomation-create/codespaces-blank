# Interior Design Manager Backend

This project is the backend for the Interior Design Manager application. It is built using TypeScript and Express, providing a RESTful API for managing interior design tasks.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd interior-design-manager/backend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   Copy the `.env.example` file from the `infra` directory to `.env` and update the values as needed.

## Usage

To start the backend server, run:
```
npm start
```

The server will be running on `http://localhost:3000` by default.

## API Endpoints

### Tasks

- **GET /tasks**: Retrieve all tasks.
- **POST /tasks**: Create a new task.
- **GET /tasks/:id**: Retrieve a specific task by ID.
- **PUT /tasks/:id**: Update a specific task by ID.
- **DELETE /tasks/:id**: Delete a specific task by ID.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.