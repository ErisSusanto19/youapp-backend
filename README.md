# YouApp - Technical Challenge

This project is a backend application for a real-time chat service, built as a technical challenge. It features user registration, login, profile management, and a one-on-one chat system with real-time notifications.

## Tech Stack

-   **Framework**: [Nest.js](https://nestjs.com/) (Node.js)
-   **Database**: [MongoDB](https://www.mongodb.com/)
-   **Real-time & Messaging**:
    -   [RabbitMQ](https://www.rabbitmq.com/) for event-driven notifications (decoupled architecture).
    -   [Socket.io](https://socket.io/) for pushing real-time messages to connected clients.
-   **Authentication**: JWT (JSON Web Tokens)
-   **Validation**: `class-validator` and DTOs
-   **Containerization**: Docker & Docker Compose
-   **API Documentation**: Swagger (OpenAPI)

## Features

-   User registration and login with JWT authentication.
-   Full CRUD for user profiles, including dynamically calculated Horoscope and Chinese Zodiac (Shio) signs.
-   One-on-one real-time chat.
-   Decoupled notification system using a message broker (RabbitMQ).
-   Interactive API documentation via Swagger.

## Getting Started

### Prerequisites

-   [Docker](https://www.docker.com/get-started/) installed on your machine.
-   [Node.js](https://nodejs.org/) (v18 or higher) for package management.

### Installation & Running the Project

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ErisSusanto19/youapp-backend
    cd youapp-backend
    ```

2.  **Create the environment file:**
    Copy the example environment file and fill in the details if necessary (the defaults should work out-of-the-box).
    ```bash
    cp .env.example .env
    ```

3.  **Build and run the containers:**
    This command will build the Nest.js image and start the application, MongoDB, and RabbitMQ containers.
    ```bash
    docker-compose up --build
    ```

    The application will be running on `http://localhost:3000`.

## API Usage

### API Documentation

Once the application is running, a complete and interactive API documentation is available via Swagger UI.

-   **Swagger Docs URL**: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

### Basic Workflow

1.  **Register**: Use the `POST /api/register` endpoint to create a new user.
2.  **Login**: Use the `POST /api/login` endpoint with your credentials to receive a JWT `access_token`.
3.  **Authorize**: Click the "Authorize" button in the Swagger UI and enter your token in the format `Bearer <your_token>`. This will authenticate you for all protected endpoints.
4.  **Create Profile**: Use the `POST /api/createProfile` endpoint to create your user profile.
5.  **Send Messages**: Use `POST /api/sendMessage` to send a message to another user.

### Testing Real-time Chat

A simple HTML client is provided to test the real-time WebSocket connection.

1.  **Register Two Users**: For example, `userA` and `userB`. Get the `_id` for `userB`.
2.  **Open the Test Client**: Open the `wstest.html` file in your browser.
3.  **Configure Client**: Edit `wstest.html` and replace the placeholder `userId` with the `_id` of `userB`.
4.  **Connect**: Refresh the `wstest.html` page. In your browser's developer console, you will see a "Connection established" message.
5.  **Send a Message**: As `userA` (using its JWT token in Postman or Swagger), send a message to `userB` via the `POST /api/sendMessage` endpoint.
6.  **Receive Message**: The message from `userA` will instantly appear in the browser console and on the page of `wstest.html`.