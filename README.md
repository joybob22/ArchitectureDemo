# Full Stack Architecture Demo

This workspace contains two separately served applications:

- `frontend/`: a Next.js app using the App Router, TypeScript models, Tailwind CSS, and API service files.
- `backend/`: a Spring Boot REST API using a feature-first package structure with `controller`, `service`, `repository`, `entity`, and `dto` kept inside the `message` feature.

## Architecture

### Frontend

The Next.js side keeps routing and state in the page layer:

- `src/app/page.tsx`: architecture overview landing page
- `src/app/messages/page.tsx`: list/create route with local React state
- `src/app/messages/[id]/page.tsx`: dynamic detail route with local React state
- `src/models/message.ts`: frontend TypeScript models
- `src/services/message-api.ts`: all HTTP calls to the Spring Boot API

### Backend

The Spring Boot side is organized by feature instead of by global layer:

```text
src/main/java/com/example/fullstackarchitecturedemo/
├── config/
│   └── WebConfig.java
└── message/
    ├── MessageController.java
    ├── MessageEntity.java
    ├── MessageRepository.java
    ├── MessageService.java
    └── dto/
        ├── CreateMessageRequest.java
        └── MessageResponse.java
```

## API Flow

1. The browser loads a Next.js route from `frontend/`.
2. A page component calls `src/services/message-api.ts`.
3. The API service sends a request to `http://localhost:8080/api/messages`.
4. Spring Boot routes the request through `MessageController -> MessageService -> MessageRepository`.
5. The backend returns DTOs, and the page updates its own local state.

## Prerequisites

You will need:

- Node.js 18+ and npm for the Next.js frontend
- Java 17+ for the Spring Boot backend
- Maven 3.9+ for the backend build and test commands

You can verify your setup with:

```bash
node -v
npm -v
java -version
mvn -v
```

## Install Node, Java, and Maven

### Option 1: Homebrew on macOS

```bash
brew install node@18 openjdk@17 maven
```

If Java is not added to your shell automatically, run the post-install command shown by:

```bash
brew info openjdk@17
```

### Option 2: Official installers

- Node.js: [https://nodejs.org/en/download](https://nodejs.org/en/download)
- Java 17+: [https://adoptium.net/](https://adoptium.net/)
- Maven: [https://maven.apache.org/download.cgi](https://maven.apache.org/download.cgi)

After installing with the official installers, reopen your terminal and re-run:

```bash
node -v
npm -v
java -version
mvn -v
```

## Run Tests

### Frontend tests

```bash
cd frontend
npm test
```

### Backend tests

```bash
cd backend
mvn test
```

## Run Locally

### Backend

Use Maven to run the Spring Boot API:

```bash
cd backend
mvn spring-boot:run
```

The backend serves:

- API: `http://localhost:8080/api/messages`
- H2 console: `http://localhost:8080/h2-console`

### Frontend

Create a local env file from the example and run the Next.js app:

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

The frontend serves at `http://localhost:3000`.

## Demo Notes

- The sample backend data is seeded from `backend/src/main/resources/data.sql`.
- Posting a new message from `/messages` writes to the in-memory H2 database.
- The UI uses Tailwind for styling, but routing and state remain explicit in the page files for demo clarity.
