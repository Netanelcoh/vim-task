# Coding Exercise - Notification Management

## Overview

Start by familiarizing yourself with the codebase. Read through the code and understand the existing structure and patterns. Take your time to explore how things are organized.

## Task 1 - Code Review

Submit a code review for the Pull Request that's currently open in the repo. Provide feedback as you would in a normal work environment.


## Task 2 - Feature Development

Your task is to develop a mechanism for sending notifications based on user preferences.

Design and implement an interface that accepts a user identifier and a message, then handles delivery according to that user's configured preferences.

### External Dependencies

Use the provided "Notification Service" as an external API for sending notifications. It's already integrated into `docker-compose.yml`.

For detailed information about its API, refer to the [Notification Service docs](notification_service.md) attached with this exercise.

### Running the Services

Start the services with Docker Compose:
```bash
docker-compose up --build
```

Access the services:
- **User Notifications Manager**: Accessible on port `8080`
- **Notification Service**: Accessible on port `5001`

### Running Locally (Development)

Install dependencies:
```bash
npm install
```

Run in development mode:
```bash
npm run start:dev
```

Run tests:
```bash
npm test
npm run test:e2e
```

### API Documentation

When running, access the interactive API documentation at:
- http://localhost:8080/docs

### Considerations

- Users may have multiple notification channels enabled
- The mechanism should be fault tolerant and handle failures gracefully
- Think about how to ensure reliability when external services are unavailable
- Consider what makes sense from a user experience perspective

### Submission

Submit your solution via a new PR in the repo.

---

Good luck! We're excited to see your solution.

